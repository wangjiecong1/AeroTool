import React, { useState } from 'react';
import { Tab, Tabs, Box } from '@mui/material';
import { QRCodeGenerator } from './Generator';
import { QRCodeDecoder } from './Decoder';
import { StyledQRCode } from './styles';

type Mode = 'generate' | 'decode';

export default function QRCode() {
  const [mode, setMode] = useState<Mode>('generate');

  return (
    <StyledQRCode>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={mode}
          onChange={(_, v) => setMode(v as Mode)}
          textColor="inherit"
          indicatorColor="primary"
          sx={{
            '& .MuiTabs-indicator': { bgcolor: '#1d1d1f' },
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              fontSize: '0.9375rem',
              minHeight: 48,
              color: 'text.secondary',
              '&.Mui-selected': { color: '#1d1d1f' },
            },
          }}
        >
          <Tab label="生成二维码" value="generate" />
          <Tab label="解析二维码" value="decode" />
        </Tabs>
      </Box>

      {mode === 'generate' ? <QRCodeGenerator /> : <QRCodeDecoder />}
    </StyledQRCode>
  );
}
