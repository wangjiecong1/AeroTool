import React, { useState, useRef, useCallback } from 'react';
import jsQR from 'jsqr';
import {
  Box,
  Button,
  Typography,
  TextField,
} from '@mui/material';

export function QRCodeDecoder() {
  const [image, setImage] = useState<string | null>(null);
  const [decodedText, setDecodedText] = useState<string>('');
  const [error, setError] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const decodeQRCode = useCallback((imageData: ImageData) => {
    const qr = jsQR(imageData.data, imageData.width, imageData.height);
    if (qr) {
      setDecodedText(qr.data);
      setError('');
    } else {
      setError('未检测到二维码，请确保图片清晰且包含二维码');
    }
  }, []);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        setImage(e.target?.result as string);

        const canvas = canvasRef.current;
        if (canvas) {
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0);
            const imageData = ctx.getImageData(0, 0, img.width, img.height);
            decodeQRCode(imageData);
          }
        }
      };
      img.src = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleImageUpload(file);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(decodedText);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {/* 上传区域 */}
      <Box
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => fileInputRef.current?.click()}
        sx={{
          border: '2px dashed',
          borderColor: 'grey.400',
          borderRadius: 2,
          p: 5,
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all 0.2s',
          '&:hover': {
            borderColor: '#1d1d1f',
            bgcolor: 'action.hover',
          },
        }}
      >
        {image ? (
          <Box
            component="img"
            src={image}
            alt="Uploaded QR"
            sx={{ maxWidth: '100%', maxHeight: 300, borderRadius: 1 }}
          />
        ) : (
          <Box className="drop-content">
            <Typography sx={{ fontSize: '2rem', mb: 1 }}>📷</Typography>
            <Typography>拖放图片到这里或点击上传</Typography>
            <Typography variant="caption" color="text.secondary">
              支持 PNG, JPG, GIF 格式
            </Typography>
          </Box>
        )}
      </Box>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleImageUpload(file);
        }}
      />

      {/* 错误提示 */}
      {error && (
        <Box
          sx={{
            p: 2,
            bgcolor: 'error.light',
            color: 'error.dark',
            borderRadius: 1,
          }}
        >
          <Typography variant="body2">{error}</Typography>
        </Box>
      )}

      {/* 解析结果 */}
      {decodedText && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Typography variant="subtitle2">解析结果:</Typography>
          <TextField
            multiline
            rows={3}
            value={decodedText}
            slotProps={{ input: { readOnly: true } }}
            fullWidth
          />
          <Button variant="contained" onClick={handleCopy} sx={{ alignSelf: 'flex-start', bgcolor: '#1d1d1f', '&:hover': { bgcolor: '#2d2d2f' } }}>
            复制内容
          </Button>
        </Box>
      )}
    </Box>
  );
}
