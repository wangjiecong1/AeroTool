import React, { useState } from 'react';
import { AwesomeQR } from '@awesomeqr/react';
import {
  Box,
  TextField,
  Slider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Collapse,
  Typography,
} from '@mui/material';
import { MuiColorInput } from 'mui-color-input';

const CORRECT_LEVEL_OPTIONS = [
  { value: 0, label: '低 (L) - 7%' },
  { value: 1, label: '中 (M) - 15%' },
  { value: 2, label: '较高 (Q) - 25%' },
  { value: 3, label: '高 (H) - 30%' },
];

export function QRCodeGenerator() {
  const [text, setText] = useState('');
  const [size, setSize] = useState(200);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [fgColor, setFgColor] = useState('#000000');
  const [logo, setLogo] = useState<string | undefined>();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  // 高级配置
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [margin, setMargin] = useState(20);
  const [correctLevel, setCorrectLevel] = useState(2);
  const [dotScale, setDotScale] = useState(0.4);
  const [whiteMargin, setWhiteMargin] = useState(true);
  const [backgroundImage, setBackgroundImage] = useState<string | undefined>();
  const [backgroundDimming, setBackgroundDimming] = useState('rgba(0,0,0,0)');
  const [logoScale, setLogoScale] = useState(0.2);
  const [logoMargin, setLogoMargin] = useState(6);
  const [logoCornerRadius, setLogoCornerRadius] = useState(8);

  const handleGenerate = async () => {
    if (!text.trim()) return;

    const awesomeQR = new AwesomeQR({
      text,
      size,
      colorDark: fgColor,
      colorLight: bgColor,
      logoImage: logo,
      logoScale,
      logoMargin,
      logoCornerRadius,
      correctLevel,
      margin,
      dotScale,
      whiteMargin,
      backgroundImage,
      backgroundDimming,
    });

    const dataUrl = await awesomeQR.draw();
    if (dataUrl) {
      setQrDataUrl(dataUrl as string);
    }
  };

  const handleDownload = () => {
    if (qrDataUrl) {
      const link = document.createElement('a');
      link.download = 'qrcode.png';
      link.href = qrDataUrl;
      link.click();
    }
  };

  return (
    <Box sx={{ display: 'flex', gap: 4, maxWidth: 900 }}>
      {/* 左侧：表单 */}
      <Box sx={{ flex: 1, maxWidth: 520, display: 'flex', flexDirection: 'column', gap: 3 }}>
        <TextField
          multiline
          rows={3}
          label="内容"
          placeholder="输入要生成二维码的内容..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          fullWidth
        />

        <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary', mt: 1 }}>
          基础配置
        </Typography>

        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Box sx={{ flex: '1 1 200px' }}>
            <Typography variant="caption" color="text.primary" sx={{ fontWeight: 500 }}>
              大小: {size}px
            </Typography>
            <Slider
              value={size}
              onChange={(_, v) => setSize(v as number)}
              min={100}
              max={400}
              step={10}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Box>
              <Typography variant="caption" color="text.primary" sx={{ mb: 0.5, display: 'block', fontWeight: 500 }}>背景颜色</Typography>
              <MuiColorInput value={bgColor} onChange={setBgColor} size="small" />
            </Box>
            <Box>
              <Typography variant="caption" color="text.primary" sx={{ mb: 0.5, display: 'block', fontWeight: 500 }}>前景颜色</Typography>
              <MuiColorInput value={fgColor} onChange={setFgColor} size="small" />
            </Box>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>纠错级别</InputLabel>
            <Select value={correctLevel} label="纠错级别" onChange={(e) => setCorrectLevel(e.target.value as number)}>
              {CORRECT_LEVEL_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>{opt.label}</MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button component="label" variant="outlined" sx={{ height: 56, borderColor: 'grey.400', color: 'text.primary' }}>
              {logo ? '更换 Logo' : '上传 Logo (可选)'}
              <input type="file" accept="image/*" hidden onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (ev) => setLogo(ev.target?.result as string);
                  reader.readAsDataURL(file);
                }
              }} />
            </Button>
            {logo && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box component="img" src={logo} alt="Logo preview" sx={{ width: 40, height: 40, objectFit: 'contain', borderRadius: 1, border: '1px solid grey.300' }} />
                <Button size="small" color="error" onClick={() => setLogo(undefined)}>清除</Button>
              </Box>
            )}
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary' }}>高级配置</Typography>
          <Button onClick={() => setShowAdvanced(!showAdvanced)} size="small">{showAdvanced ? '▲' : '▼'}</Button>
        </Box>

        <Collapse in={showAdvanced}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, pl: 2 }}>
            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              <Box sx={{ flex: '1 1 150px' }}>
                <Typography variant="caption" color="text.primary" sx={{ fontWeight: 500 }}>边距: {margin}px</Typography>
                <Slider value={margin} onChange={(_, v) => setMargin(v as number)} min={0} max={40} />
              </Box>
              <Box sx={{ flex: '1 1 150px' }}>
                <Typography variant="caption" color="text.primary" sx={{ fontWeight: 500 }}>点阵缩放: {dotScale.toFixed(1)}</Typography>
                <Slider value={dotScale} onChange={(_, v) => setDotScale(v as number)} min={0.1} max={1} step={0.1} />
              </Box>
              <FormControl sx={{ minWidth: 120 }}>
                <InputLabel>白色边距</InputLabel>
                <Select value={whiteMargin ? 1 : 0} label="白色边距" onChange={(e) => setWhiteMargin(e.target.value === 1)}>
                  <MenuItem value={1}>是</MenuItem>
                  <MenuItem value={0}>否</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Typography variant="caption" color="text.primary" sx={{ fontWeight: 500 }}>背景图片</Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                <Button component="label" variant="outlined" size="small" sx={{ borderColor: 'grey.400', color: 'text.primary' }}>
                  {backgroundImage ? '更换背景图' : '选择背景图'}
                  <input type="file" accept="image/*" hidden onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = (ev) => setBackgroundImage(ev.target?.result as string);
                      reader.readAsDataURL(file);
                    }
                  }} />
                </Button>
                {backgroundImage && (
                  <>
                    <Box component="img" src={backgroundImage} alt="Background preview" sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 1, border: '1px solid grey.300' }} />
                    <Box>
                      <Typography variant="caption" sx={{ mb: 0.5, display: 'block', color: 'text.primary', fontWeight: 500 }}>背景遮罩</Typography>
                      <MuiColorInput value="#000000" onChange={setBackgroundDimming} size="small" />
                    </Box>
                    <Button size="small" color="error" onClick={() => setBackgroundImage(undefined)}>清除</Button>
                  </>
                )}
              </Box>
            </Box>

            <Typography variant="caption" color="text.primary" sx={{ fontWeight: 500 }}>Logo 配置</Typography>
            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              <Box sx={{ flex: '1 1 120px' }}>
                <Typography variant="caption" color="text.primary" sx={{ fontWeight: 500 }}>大小: {(logoScale * 100).toFixed(0)}%</Typography>
                <Slider value={logoScale} onChange={(_, v) => setLogoScale(v as number)} min={0.1} max={0.4} step={0.05} />
              </Box>
              <Box sx={{ flex: '1 1 120px' }}>
                <Typography variant="caption" color="text.primary" sx={{ fontWeight: 500 }}>边距: {logoMargin}px</Typography>
                <Slider value={logoMargin} onChange={(_, v) => setLogoMargin(v as number)} min={0} max={20} />
              </Box>
              <Box sx={{ flex: '1 1 120px' }}>
                <Typography variant="caption" color="text.primary" sx={{ fontWeight: 500 }}>圆角: {logoCornerRadius}px</Typography>
                <Slider value={logoCornerRadius} onChange={(_, v) => setLogoCornerRadius(v as number)} min={0} max={20} />
              </Box>
            </Box>
          </Box>
        </Collapse>

        <Button
          variant="contained"
          onClick={handleGenerate}
          disabled={!text.trim()}
          sx={{ py: 1.5, bgcolor: '#1d1d1f', '&:hover': { bgcolor: '#2d2d2f' } }}
        >
          生成二维码
        </Button>
      </Box>

      {/* 右侧：预览 */}
      <Box sx={{ position: 'sticky', top: 24, alignSelf: 'flex-start', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <Box
          sx={{
            width: Math.min(size + 48, 280),
            height: Math.min(size + 48, 280),
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: bgColor,
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'divider',
            p: 3,
          }}
        >
          {qrDataUrl ? (
            <Box component="img" src={qrDataUrl} alt="QR Code" sx={{ width: size, height: size }} />
          ) : (
            <Typography variant="caption" color="text.secondary">
              预览区域
            </Typography>
          )}
        </Box>
        {qrDataUrl && (
          <Button variant="contained" onClick={handleDownload} sx={{ bgcolor: '#1d1d1f', '&:hover': { bgcolor: '#2d2d2f' } }}>
            下载二维码
          </Button>
        )}
      </Box>
    </Box>
  );
}
