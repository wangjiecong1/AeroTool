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

type DiffStatus = 'equal' | 'added' | 'removed' | 'changed';
type Side = 'left' | 'right';

interface ParsedJson {
  value: unknown;
  formatted: string;
  error: string;
}

interface DiffLine {
  id: string;
  status: DiffStatus;
  leftText: string;
  rightText: string;
  leftLineNumber?: number;
  rightLineNumber?: number;
}

const emptyParsed: ParsedJson = { value: null, formatted: '', error: '' };
const minEditorRows = 14;
const maxEditorRows = 24;

const getEditorRows = (values: string[]) => {
  const maxLines = Math.max(...values.map((value) => value.split('\n').length), minEditorRows);
  return Math.min(maxLines, maxEditorRows);
};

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

type DiffOp = {
  status: DiffStatus;
  leftText?: string;
  rightText?: string;
  leftLineNumber?: number;
  rightLineNumber?: number;
};

const createFormattedDiffLines = (leftFormatted: string, rightFormatted: string) => {
  const leftLines = leftFormatted.split('\n');
  const rightLines = rightFormatted.split('\n');
  const dp = Array.from({ length: leftLines.length + 1 }, () => Array(rightLines.length + 1).fill(0));

  for (let leftIndex = leftLines.length - 1; leftIndex >= 0; leftIndex -= 1) {
    for (let rightIndex = rightLines.length - 1; rightIndex >= 0; rightIndex -= 1) {
      dp[leftIndex][rightIndex] =
        leftLines[leftIndex] === rightLines[rightIndex]
          ? dp[leftIndex + 1][rightIndex + 1] + 1
          : Math.max(dp[leftIndex + 1][rightIndex], dp[leftIndex][rightIndex + 1]);
    }
  }

  const ops: DiffOp[] = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < leftLines.length || rightIndex < rightLines.length) {
    if (leftIndex < leftLines.length && rightIndex < rightLines.length && leftLines[leftIndex] === rightLines[rightIndex]) {
      ops.push({
        status: 'equal',
        leftText: leftLines[leftIndex],
        rightText: rightLines[rightIndex],
        leftLineNumber: leftIndex + 1,
        rightLineNumber: rightIndex + 1,
      });
      leftIndex += 1;
      rightIndex += 1;
    } else if (rightIndex >= rightLines.length || (leftIndex < leftLines.length && dp[leftIndex + 1][rightIndex] >= dp[leftIndex][rightIndex + 1])) {
      ops.push({
        status: 'removed',
        leftText: leftLines[leftIndex],
        leftLineNumber: leftIndex + 1,
      });
      leftIndex += 1;
    } else {
      ops.push({
        status: 'added',
        rightText: rightLines[rightIndex],
        rightLineNumber: rightIndex + 1,
      });
      rightIndex += 1;
    }
  }

  const rows: DiffLine[] = [];
  let opIndex = 0;

  while (opIndex < ops.length) {
    const current = ops[opIndex];

    if (current.status === 'equal') {
      rows.push({
        id: `equal-${opIndex}`,
        status: 'equal',
        leftText: current.leftText || '',
        rightText: current.rightText || '',
        leftLineNumber: current.leftLineNumber,
        rightLineNumber: current.rightLineNumber,
      });
      opIndex += 1;
      continue;
    }

    const removed: DiffOp[] = [];
    const added: DiffOp[] = [];

    while (opIndex < ops.length && ops[opIndex].status !== 'equal') {
      if (ops[opIndex].status === 'removed') removed.push(ops[opIndex]);
      if (ops[opIndex].status === 'added') added.push(ops[opIndex]);
      opIndex += 1;
    }

    const pairCount = Math.max(removed.length, added.length);
    for (let index = 0; index < pairCount; index += 1) {
      const left = removed[index];
      const right = added[index];
      rows.push({
        id: `diff-${rows.length}`,
        status: left && right ? 'changed' : left ? 'removed' : 'added',
        leftText: left?.leftText || '',
        rightText: right?.rightText || '',
        leftLineNumber: left?.leftLineNumber,
        rightLineNumber: right?.rightLineNumber,
      });
    }
  }

  return rows;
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
      if (current === '"') {
        quote = current;
        output += current;
        escaped = false;
      } else if (current === "'") {
        quote = current;
        buffer = '';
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
    const lines = left.error || right.error ? [] : createFormattedDiffLines(left.formatted, right.formatted);
    return { left, right, lines, isReady: true };
  }, [compareEnabled, leftJson, rightJson]);

  const changedCount = compareState.lines.filter((line) => line.status !== 'equal').length;
  const editorRows = useMemo(
    () => getEditorRows(compareEnabled ? [leftJson, rightJson] : [leftJson]),
    [compareEnabled, leftJson, rightJson],
  );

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
        rows={editorRows}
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
                      {compareState.lines.map((line) => (
                        <Box className={`diff-row ${line.status}`} key={`left-${line.id}`}>
                          <span className="line-number">{line.leftLineNumber || ''}</span>
                          <code>{line.leftText}</code>
                        </Box>
                      ))}
                    </Box>
                    <Box className="diff-pane">
                      {compareState.lines.map((line) => (
                        <Box className={`diff-row ${line.status}`} key={`right-${line.id}`}>
                          <span className="line-number">{line.rightLineNumber || ''}</span>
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
