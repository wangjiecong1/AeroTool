import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Slider,
  Stack,
  Typography,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CropIcon from '@mui/icons-material/Crop';
import DownloadIcon from '@mui/icons-material/Download';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import TuneIcon from '@mui/icons-material/Tune';
import { StyledImageConverter } from './styles';

type OutputFormat = 'image/jpeg' | 'image/png' | 'image/webp';
type DragMode = 'move' | 'nw' | 'ne' | 'sw' | 'se';

interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface DragState {
  mode: DragMode;
  startX: number;
  startY: number;
  startCrop: CropRect;
}

const aspectOptions = [
  { label: '自由', value: 'free', ratio: null },
  { label: '1:1', value: '1:1', ratio: 1 },
  { label: '4:3', value: '4:3', ratio: 4 / 3 },
  { label: '3:4', value: '3:4', ratio: 3 / 4 },
  { label: '16:9', value: '16:9', ratio: 16 / 9 },
  { label: '9:16', value: '9:16', ratio: 9 / 16 },
];

const formatOptions = [
  { label: 'JPG', value: 'image/jpeg', extension: 'jpg' },
  { label: 'PNG', value: 'image/png', extension: 'png' },
  { label: 'WebP', value: 'image/webp', extension: 'webp' },
];

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
};

const getAspectRatio = (value: string) => aspectOptions.find((item) => item.value === value)?.ratio ?? null;

export default function ImageConverter() {
  const [imageUrl, setImageUrl] = useState('');
  const [fileName, setFileName] = useState('converted-image');
  const [sourceSize, setSourceSize] = useState(0);
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
  const [crop, setCrop] = useState<CropRect>({ x: 10, y: 10, width: 80, height: 80 });
  const [aspect, setAspect] = useState('free');
  const [format, setFormat] = useState<OutputFormat>('image/webp');
  const [quality, setQuality] = useState(82);
  const [resultUrl, setResultUrl] = useState('');
  const [resultSize, setResultSize] = useState(0);
  const [error, setError] = useState('');
  const imageRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dragRef = useRef<DragState | null>(null);

  const activeFormat = useMemo(
    () => formatOptions.find((item) => item.value === format) || formatOptions[0],
    [format],
  );

  const resetResult = useCallback(() => {
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl);
    }
    setResultUrl('');
    setResultSize(0);
  }, [resultUrl]);

  useEffect(() => {
    return () => {
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      if (resultUrl) URL.revokeObjectURL(resultUrl);
    };
  }, [imageUrl, resultUrl]);

  const updateAspectCrop = (ratio: number | null) => {
    if (!ratio) return;
    setCrop((current) => {
      let width = current.width;
      let height = width / ratio;
      if (height > 95) {
        height = 95;
        width = height * ratio;
      }
      width = clamp(width, 10, 95);
      height = clamp(height, 10, 95);
      return {
        x: clamp(current.x + current.width / 2 - width / 2, 0, 100 - width),
        y: clamp(current.y + current.height / 2 - height / 2, 0, 100 - height),
        width,
        height,
      };
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('请选择图片文件');
      return;
    }

    if (imageUrl) URL.revokeObjectURL(imageUrl);
    resetResult();
    setError('');
    setSourceSize(file.size);
    setFileName(file.name.replace(/\.[^/.]+$/, '') || 'converted-image');
    setImageUrl(URL.createObjectURL(file));
    setCrop({ x: 10, y: 10, width: 80, height: 80 });
    event.target.value = '';
  };

  const handleImageLoad = () => {
    const image = imageRef.current;
    if (!image) return;
    setNaturalSize({ width: image.naturalWidth, height: image.naturalHeight });
  };

  const buildCropFromPointer = useCallback((event: PointerEvent) => {
    const image = imageRef.current;
    const drag = dragRef.current;
    if (!image || !drag) return;

    const bounds = image.getBoundingClientRect();
    const dx = ((event.clientX - drag.startX) / bounds.width) * 100;
    const dy = ((event.clientY - drag.startY) / bounds.height) * 100;
    const ratio = getAspectRatio(aspect);
    const minSize = 8;
    const start = drag.startCrop;
    let next = { ...start };

    if (drag.mode === 'move') {
      next.x = clamp(start.x + dx, 0, 100 - start.width);
      next.y = clamp(start.y + dy, 0, 100 - start.height);
      setCrop(next);
      return;
    }

    const leftMode = drag.mode === 'nw' || drag.mode === 'sw';
    const topMode = drag.mode === 'nw' || drag.mode === 'ne';
    const right = start.x + start.width;
    const bottom = start.y + start.height;

    if (leftMode) {
      next.x = clamp(start.x + dx, 0, right - minSize);
      next.width = right - next.x;
    } else {
      next.width = clamp(start.width + dx, minSize, 100 - start.x);
    }

    if (topMode) {
      next.y = clamp(start.y + dy, 0, bottom - minSize);
      next.height = bottom - next.y;
    } else {
      next.height = clamp(start.height + dy, minSize, 100 - start.y);
    }

    if (ratio) {
      if (next.width / next.height > ratio) {
        next.width = next.height * ratio;
      } else {
        next.height = next.width / ratio;
      }

      if (leftMode) next.x = right - next.width;
      if (topMode) next.y = bottom - next.height;
      next.x = clamp(next.x, 0, 100 - next.width);
      next.y = clamp(next.y, 0, 100 - next.height);
    }

    setCrop(next);
  }, [aspect]);

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => buildCropFromPointer(event);
    const handlePointerUp = () => {
      dragRef.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [buildCropFromPointer]);

  const beginDrag = (event: React.PointerEvent, mode: DragMode) => {
    event.preventDefault();
    event.stopPropagation();
    dragRef.current = {
      mode,
      startX: event.clientX,
      startY: event.clientY,
      startCrop: crop,
    };
  };

  const handleAspectChange = (value: string) => {
    setAspect(value);
    updateAspectCrop(getAspectRatio(value));
  };

  const resetCrop = () => {
    setAspect('free');
    setCrop({ x: 10, y: 10, width: 80, height: 80 });
    resetResult();
  };

  const handleConvert = async () => {
    const image = imageRef.current;
    if (!image || !naturalSize.width || !naturalSize.height) return;

    resetResult();
    setError('');

    const sourceX = Math.round((crop.x / 100) * naturalSize.width);
    const sourceY = Math.round((crop.y / 100) * naturalSize.height);
    const sourceWidth = Math.round((crop.width / 100) * naturalSize.width);
    const sourceHeight = Math.round((crop.height / 100) * naturalSize.height);
    const canvas = document.createElement('canvas');
    canvas.width = sourceWidth;
    canvas.height = sourceHeight;
    const context = canvas.getContext('2d');

    if (!context) {
      setError('当前浏览器无法处理图片');
      return;
    }

    if (format === 'image/jpeg') {
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }

    context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          setError('图片转换失败，请换一种输出格式重试');
          return;
        }
        setResultUrl(URL.createObjectURL(blob));
        setResultSize(blob.size);
      },
      format,
      format === 'image/png' ? undefined : quality / 100,
    );
  };

  const handleDownload = () => {
    if (!resultUrl) return;
    const link = document.createElement('a');
    link.href = resultUrl;
    link.download = `${fileName}.${activeFormat.extension}`;
    link.click();
  };

  const cropPixelWidth = Math.round((crop.width / 100) * naturalSize.width);
  const cropPixelHeight = Math.round((crop.height / 100) * naturalSize.height);

  return (
    <StyledImageConverter>
      <Box className="converter-shell">
        <Box>
          {!imageUrl ? (
            <Box className="upload-zone" onClick={() => fileInputRef.current?.click()}>
              <Stack spacing={2} sx={{ alignItems: 'center' }}>
                <CloudUploadIcon sx={{ fontSize: 48, color: '#1d1d1f' }} />
                <Box>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 600, color: '#1d1d1f' }}>
                    上传图片
                  </Typography>
                  <Typography sx={{ mt: 0.75, color: 'text.secondary', fontSize: '0.875rem' }}>
                    支持 JPG、PNG、WebP 等常见图片格式
                  </Typography>
                </Box>
                <Button variant="contained" startIcon={<CloudUploadIcon />} sx={{ bgcolor: '#1d1d1f' }}>
                  选择文件
                </Button>
              </Stack>
            </Box>
          ) : (
            <Box className="editor-stage">
              <Box className="image-wrap">
                <Box
                  component="img"
                  ref={imageRef}
                  src={imageUrl}
                  alt="待处理图片"
                  className="source-image"
                  onLoad={handleImageLoad}
                  draggable={false}
                />
                <Box
                  className="crop-box"
                  onPointerDown={(event) => beginDrag(event, 'move')}
                  sx={{
                    left: `${crop.x}%`,
                    top: `${crop.y}%`,
                    width: `${crop.width}%`,
                    height: `${crop.height}%`,
                  }}
                >
                  {(['nw', 'ne', 'sw', 'se'] as DragMode[]).map((handle) => (
                    <span
                      key={handle}
                      className={`crop-handle ${handle}`}
                      onPointerDown={(event) => beginDrag(event, handle)}
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          )}

          <input ref={fileInputRef} hidden type="file" accept="image/*" onChange={handleFileChange} />
        </Box>

        <Stack spacing={3}>
          <Box>
            <Typography sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600, mb: 2 }}>
              <CropIcon fontSize="small" />
              裁剪设置
            </Typography>
            <FormControl fullWidth size="small">
              <InputLabel>裁剪比例</InputLabel>
              <Select label="裁剪比例" value={aspect} onChange={(event) => handleAspectChange(event.target.value)}>
                {aspectOptions.map((item) => (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Typography sx={{ mt: 1.5, color: 'text.secondary', fontSize: '0.875rem' }}>
              当前裁剪尺寸：{cropPixelWidth || 0} × {cropPixelHeight || 0}px
            </Typography>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<RestartAltIcon />}
              onClick={resetCrop}
              sx={{ mt: 2 }}
              disabled={!imageUrl}
            >
              重置裁剪
            </Button>
          </Box>

          <Divider />

          <Box>
            <Typography sx={{ display: 'flex', alignItems: 'center', gap: 1, fontWeight: 600, mb: 2 }}>
              <TuneIcon fontSize="small" />
              输出设置
            </Typography>
            <Stack spacing={2}>
              <FormControl fullWidth size="small">
                <InputLabel>输出格式</InputLabel>
                <Select label="输出格式" value={format} onChange={(event) => setFormat(event.target.value as OutputFormat)}>
                  {formatOptions.map((item) => (
                    <MenuItem key={item.value} value={item.value}>
                      {item.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Box>
                <Typography sx={{ fontSize: '0.875rem', color: format === 'image/png' ? 'text.disabled' : 'text.secondary' }}>
                  压缩质量：{quality}%
                </Typography>
                <Slider
                  value={quality}
                  min={1}
                  max={100}
                  disabled={format === 'image/png'}
                  onChange={(_, value) => setQuality(value as number)}
                />
              </Box>

              <Button
                variant="contained"
                onClick={handleConvert}
                disabled={!imageUrl}
                sx={{ bgcolor: '#1d1d1f' }}
              >
                转换并压缩
              </Button>
            </Stack>
          </Box>

          <Divider />

          <Box>
            <Typography sx={{ fontWeight: 600, mb: 1.5 }}>结果预览</Typography>
            {resultUrl ? (
              <Stack spacing={1.5}>
                <Box component="img" src={resultUrl} alt="转换结果" className="preview-image" />
                <Typography sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  原图 {formatBytes(sourceSize)}，输出 {formatBytes(resultSize)}
                </Typography>
                <Button variant="outlined" startIcon={<DownloadIcon />} onClick={handleDownload}>
                  下载图片
                </Button>
              </Stack>
            ) : (
              <Typography sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                完成转换后会显示预览和文件大小
              </Typography>
            )}
          </Box>

          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </Box>
    </StyledImageConverter>
  );
}
