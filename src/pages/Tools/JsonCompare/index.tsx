import { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  FormControlLabel,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import CompareArrowsIcon from '@mui/icons-material/CompareArrows';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DataObjectIcon from '@mui/icons-material/DataObject';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import { StyledJsonCompare } from './styles';

type DiffStatus = 'equal' | 'added' | 'removed' | 'changed' | 'type';
type Side = 'left' | 'right';

interface ParsedJson {
  value: unknown;
  formatted: string;
  error: string;
}

interface FlatValue {
  type: string;
  display: string;
}

interface DiffLine {
  path: string;
  status: DiffStatus;
  leftText: string;
  rightText: string;
}

const emptyParsed: ParsedJson = { value: null, formatted: '', error: '' };

const parseJson = (text: string): ParsedJson => {
  if (!text.trim()) return emptyParsed;

  try {
    const value = JSON.parse(text);
    return { value, formatted: JSON.stringify(value, null, 2), error: '' };
  } catch (error) {
    return {
      value: null,
      formatted: '',
      error: error instanceof Error ? error.message : 'JSON 格式不正确',
    };
  }
};

const getValueType = (value: unknown) => {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
};

const displayValue = (value: unknown) => {
  if (typeof value === 'string') return JSON.stringify(value);
  if (value === undefined) return 'undefined';
  return JSON.stringify(value);
};

const childPath = (path: string, key: string | number) => {
  if (typeof key === 'number') return `${path}[${key}]`;
  return /^[A-Za-z_$][\w$]*$/.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]`;
};

const flattenJson = (value: unknown, path = '$', output = new Map<string, FlatValue>()) => {
  const type = getValueType(value);
  output.set(path, { type, display: displayValue(value) });

  if (Array.isArray(value)) {
    value.forEach((item, index) => flattenJson(item, childPath(path, index), output));
    return output;
  }

  if (value && typeof value === 'object') {
    Object.entries(value as Record<string, unknown>).forEach(([key, item]) => {
      flattenJson(item, childPath(path, key), output);
    });
  }

  return output;
};

const isContainerType = (type: string) => type === 'object' || type === 'array';

const createDiffLines = (leftValue: unknown, rightValue: unknown) => {
  const leftMap = flattenJson(leftValue);
  const rightMap = flattenJson(rightValue);
  const paths = Array.from(new Set([...Array.from(leftMap.keys()), ...Array.from(rightMap.keys())])).sort((a, b) =>
    a.localeCompare(b),
  );

  return paths.map<DiffLine>((path) => {
    const left = leftMap.get(path);
    const right = rightMap.get(path);

    if (!left && right) {
      return { path, status: 'added', leftText: '', rightText: `${path}: ${right.display}` };
    }

    if (left && !right) {
      return { path, status: 'removed', leftText: `${path}: ${left.display}`, rightText: '' };
    }

    if (!left || !right) {
      return { path, status: 'equal', leftText: '', rightText: '' };
    }

    if (left.type !== right.type) {
      return {
        path,
        status: 'type',
        leftText: `${path}: ${left.display}  // ${left.type}`,
        rightText: `${path}: ${right.display}  // ${right.type}`,
      };
    }

    if (!isContainerType(left.type) && left.display !== right.display) {
      return {
        path,
        status: 'changed',
        leftText: `${path}: ${left.display}`,
        rightText: `${path}: ${right.display}`,
      };
    }

    return {
      path,
      status: 'equal',
      leftText: `${path}: ${left.display}`,
      rightText: `${path}: ${right.display}`,
    };
  });
};

const stripJsonComments = (input: string) => {
  let output = '';
  let quote: '"' | "'" | '' = '';
  let escaped = false;

  for (let index = 0; index < input.length; index += 1) {
    const current = input[index];
    const next = input[index + 1];

    if (quote) {
      output += current;
      if (escaped) {
        escaped = false;
      } else if (current === '\\') {
        escaped = true;
      } else if (current === quote) {
        quote = '';
      }
      continue;
    }

    if (current === '"' || current === "'") {
      quote = current;
      output += current;
      continue;
    }

    if (current === '/' && next === '/') {
      while (index < input.length && input[index] !== '\n') index += 1;
      output += '\n';
      continue;
    }

    if (current === '/' && next === '*') {
      index += 2;
      while (index < input.length && !(input[index] === '*' && input[index + 1] === '/')) index += 1;
      index += 1;
      continue;
    }

    output += current;
  }

  return output;
};

const normalizeSingleQuotedStrings = (input: string) => {
  let output = '';
  let quote: '"' | "'" | '' = '';
  let buffer = '';
  let escaped = false;

  for (let index = 0; index < input.length; index += 1) {
    const current = input[index];

    if (!quote) {
      if (current === '"' || current === "'") {
        quote = current;
        buffer = current === "'" ? '' : current;
        escaped = false;
      } else {
        output += current;
      }
      continue;
    }

    if (quote === '"') {
      output += current;
      if (escaped) {
        escaped = false;
      } else if (current === '\\') {
        escaped = true;
      } else if (current === '"') {
        quote = '';
      }
      continue;
    }

    if (escaped) {
      buffer += current === "'" ? "'" : `\\${current}`;
      escaped = false;
      continue;
    }

    if (current === '\\') {
      escaped = true;
      continue;
    }

    if (current === "'") {
      output += JSON.stringify(buffer);
      quote = '';
      continue;
    }

    buffer += current;
  }

  return quote === "'" ? `${output}${JSON.stringify(buffer)}` : output;
};

const repairJsonText = (text: string) => {
  const repaired = normalizeSingleQuotedStrings(stripJsonComments(text))
    .replace(/^\uFEFF/, '')
    .replace(/;\s*$/, '')
    .replace(/([{,]\s*)([A-Za-z_$][\w$]*)\s*:/g, '$1"$2":')
    .replace(/,\s*([}\]])/g, '$1')
    .replace(/\bTrue\b/g, 'true')
    .replace(/\bFalse\b/g, 'false')
    .replace(/\bNone\b/g, 'null')
    .replace(/\bundefined\b/g, 'null')
    .trim();

  const parsed = parseJson(repaired);
  return parsed.error ? { text: repaired, parsed } : { text: parsed.formatted, parsed };
};

const unescapeText = (text: string) => {
  const trimmed = text.trim();
  if (!trimmed) return '';

  try {
    const parsed = JSON.parse(trimmed);
    if (typeof parsed === 'string') return parsed;
  } catch {
    // Continue with common escaped JSON snippets.
  }

  return trimmed
    .replace(/\\"/g, '"')
    .replace(/\\n/g, '\n')
    .replace(/\\r/g, '\r')
    .replace(/\\t/g, '\t')
    .replace(/\\\\/g, '\\');
};

const formatError = (parsed: ParsedJson, label: string) => (parsed.error ? `${label}：${parsed.error}` : '');

export default function JsonCompare() {
  const [leftJson, setLeftJson] = useState('');
  const [rightJson, setRightJson] = useState('');
  const [compareEnabled, setCompareEnabled] = useState(false);
  const [leftParsed, setLeftParsed] = useState<ParsedJson>(emptyParsed);
  const [rightParsed, setRightParsed] = useState<ParsedJson>(emptyParsed);
  const [message, setMessage] = useState('');

  const compareState = useMemo(() => {
    if (!compareEnabled || !leftJson.trim() || !rightJson.trim()) {
      return { left: emptyParsed, right: emptyParsed, lines: [] as DiffLine[], isReady: false };
    }

    const left = parseJson(leftJson);
    const right = parseJson(rightJson);
    const lines = left.error || right.error ? [] : createDiffLines(left.value, right.value);
    return { left, right, lines, isReady: true };
  }, [compareEnabled, leftJson, rightJson]);

  const changedCount = compareState.lines.filter((line) => line.status !== 'equal').length;

  const updateSide = (side: Side, value: string) => {
    if (side === 'left') {
      setLeftJson(value);
      setLeftParsed(emptyParsed);
    } else {
      setRightJson(value);
      setRightParsed(emptyParsed);
    }
  };

  const formatSide = (side: Side) => {
    const source = side === 'left' ? leftJson : rightJson;
    const parsed = parseJson(source);

    if (side === 'left') setLeftParsed(parsed);
    else setRightParsed(parsed);

    if (parsed.error) {
      setMessage(`${side === 'left' ? '左侧' : '右侧'} JSON 格式不正确`);
      return;
    }

    updateSide(side, parsed.formatted);
    if (side === 'left') setLeftParsed(parsed);
    else setRightParsed(parsed);
    setMessage(`${side === 'left' ? '左侧' : '右侧'}已格式化`);
  };

  const repairSide = (side: Side) => {
    const source = side === 'left' ? leftJson : rightJson;
    const repaired = repairJsonText(source);

    updateSide(side, repaired.text);
    if (side === 'left') setLeftParsed(repaired.parsed);
    else setRightParsed(repaired.parsed);

    setMessage(repaired.parsed.error ? '已尝试修复，但仍需手动调整' : `${side === 'left' ? '左侧' : '右侧'}已自动修复`);
  };

  const escapeSide = (side: Side) => {
    const source = side === 'left' ? leftJson : rightJson;
    updateSide(side, JSON.stringify(source));
    setMessage(`${side === 'left' ? '左侧' : '右侧'}已转义`);
  };

  const unescapeSide = (side: Side) => {
    const source = side === 'left' ? leftJson : rightJson;
    updateSide(side, unescapeText(source));
    setMessage(`${side === 'left' ? '左侧' : '右侧'}已反转义`);
  };

  const copySide = async (side: Side) => {
    const source = side === 'left' ? leftJson : rightJson;
    await navigator.clipboard.writeText(source);
    setMessage(`${side === 'left' ? '左侧' : '右侧'}已复制`);
  };

  const clearAll = () => {
    setLeftJson('');
    setRightJson('');
    setLeftParsed(emptyParsed);
    setRightParsed(emptyParsed);
    setMessage('');
  };

  const renderEditor = (side: Side, label: string, value: string, parsed: ParsedJson, onChange: (value: string) => void) => (
    <Box className="editor-panel">
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
        <Typography sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600 }}>
          {side === 'left' ? <DataObjectIcon fontSize="small" /> : <CompareArrowsIcon fontSize="small" />}
          {label}
        </Typography>
        {parsed.formatted && !parsed.error && <Chip size="small" color="success" label="格式正确" />}
      </Stack>

      <TextField
        fullWidth
        multiline
        minRows={14}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder='{"name":"效率工具箱","version":1}'
        error={!!parsed.error}
        helperText={parsed.error ? `格式错误：${parsed.error}` : ' '}
        sx={{
          '& textarea': {
            fontFamily: "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace",
            fontSize: '0.875rem',
            lineHeight: 1.65,
          },
        }}
      />

      <Stack direction="row" spacing={1} sx={{ mt: 1.5, flexWrap: 'wrap', gap: 1 }}>
        <Button size="small" variant="outlined" startIcon={<FormatAlignLeftIcon />} onClick={() => formatSide(side)} disabled={!value.trim()}>
          格式化
        </Button>
        <Button size="small" variant="outlined" startIcon={<AutoFixHighIcon />} onClick={() => repairSide(side)} disabled={!value.trim()}>
          自动修复
        </Button>
        <Button size="small" variant="outlined" startIcon={<SwapHorizIcon />} onClick={() => escapeSide(side)} disabled={!value}>
          转义
        </Button>
        <Button size="small" variant="outlined" startIcon={<SwapHorizIcon />} onClick={() => unescapeSide(side)} disabled={!value.trim()}>
          反转义
        </Button>
        <Button size="small" variant="text" startIcon={<ContentCopyIcon />} onClick={() => copySide(side)} disabled={!value}>
          复制
        </Button>
      </Stack>
    </Box>
  );

  return (
    <StyledJsonCompare>
      <Stack spacing={3}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={2}
          sx={{ justifyContent: 'space-between', alignItems: { xs: 'stretch', md: 'center' } }}
        >
          <FormControlLabel
            control={<Switch checked={compareEnabled} onChange={(event) => setCompareEnabled(event.target.checked)} />}
            label="开启 JSON 对比"
          />
          <Button variant="text" color="inherit" startIcon={<RestartAltIcon />} onClick={clearAll}>
            清空
          </Button>
        </Stack>

        {message && <Alert severity="info">{message}</Alert>}

        <Box className={`json-grid ${compareEnabled ? '' : 'single'}`}>
          {renderEditor('left', '原始 JSON', leftJson, leftParsed, (value) => updateSide('left', value))}
          {compareEnabled && renderEditor('right', '对比 JSON', rightJson, rightParsed, (value) => updateSide('right', value))}
        </Box>

        {compareEnabled && (
          <>
            <Divider />
            <Box>
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={1.5}
                sx={{ justifyContent: 'space-between', alignItems: { xs: 'stretch', md: 'center' }, mb: 1.5 }}
              >
                <Typography sx={{ fontWeight: 600 }}>对比结果</Typography>
                {compareState.isReady && !compareState.left.error && !compareState.right.error && (
                  <Chip color={changedCount ? 'warning' : 'success'} label={changedCount ? `${changedCount} 处差异` : '完全匹配'} />
                )}
              </Stack>

              {!leftJson.trim() || !rightJson.trim() ? (
                <Alert severity="info">请输入两段 JSON。</Alert>
              ) : compareState.left.error || compareState.right.error ? (
                <Stack spacing={1}>
                  {formatError(compareState.left, '左侧') && <Alert severity="error">{formatError(compareState.left, '左侧')}</Alert>}
                  {formatError(compareState.right, '右侧') && <Alert severity="error">{formatError(compareState.right, '右侧')}</Alert>}
                </Stack>
              ) : (
                <Box className="diff-editor">
                  <Box className="diff-header">
                    <span>原始 JSON</span>
                    <span>对比 JSON</span>
                  </Box>
                  <Box className="diff-body">
                    <Box className="diff-pane">
                      {compareState.lines.map((line, index) => (
                        <Box className={`diff-row ${line.status}`} key={`left-${line.path}`}>
                          <span className="line-number">{index + 1}</span>
                          <code>{line.leftText}</code>
                        </Box>
                      ))}
                    </Box>
                    <Box className="diff-pane">
                      {compareState.lines.map((line, index) => (
                        <Box className={`diff-row ${line.status}`} key={`right-${line.path}`}>
                          <span className="line-number">{index + 1}</span>
                          <code>{line.rightText}</code>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
          </>
        )}
      </Stack>
    </StyledJsonCompare>
  );
}
