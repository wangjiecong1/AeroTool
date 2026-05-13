import { useState, useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import EfficiencyToolboxIcon from '../../assets/icons/Efficiency_Toolbox.png';
import { tools, categories } from '../../pages/Tools/tools';

interface LayoutProps {
  children: React.ReactNode;
  activeTool?: string;
  onToolSelect: (toolId: string) => void;
  onOpenCommandPalette: () => void;
}

export default function Layout({ children, activeTool, onToolSelect, onOpenCommandPalette }: LayoutProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onOpenCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenCommandPalette]);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar */}
      <Box
        component="aside"
        sx={{
          width: 280,
          bgcolor: '#f5f5f7',
          borderRight: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column',
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 50,
          '@media (max-width: 768px)': { display: 'none' },
        }}
      >
        {/* Header */}
        <Box sx={{ p: '28px 24px', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box component="img" src={EfficiencyToolboxIcon} alt="效率工具箱" sx={{ width: 40, height: 40, objectFit: 'contain' }} />
            <Typography sx={{ fontSize: '1.125rem', fontWeight: 600, color: '#1d1d1f', letterSpacing: '-0.02em' }}>
              效率工具箱
            </Typography>
          </Box>
        </Box>

        {/* Search */}
        <Box
          onClick={onOpenCommandPalette}
          sx={{
            m: 2,
            p: '10px 14px',
            bgcolor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            fontSize: '0.875rem',
            color: 'text.secondary',
            cursor: 'pointer',
            '&:hover': { borderColor: 'rgba(0,0,0,0.15)' },
          }}
        >
          🔍 搜索工具...
          <Box component="span" sx={{ ml: 'auto', fontSize: '0.75rem', color: 'text.disabled', bgcolor: '#f5f5f7', px: 1, py: 0.25, borderRadius: 1 }}>
            {isMobile ? '点击' : '⌘K'}
          </Box>
        </Box>

        {/* Nav */}
        <Box sx={{ flex: 1, overflowY: 'auto', p: '8px 12px' }}>
          {categories.map((category) => (
            <Box key={category} sx={{ mb: 3 }}>
              <Typography
                component="span"
                sx={{
                  display: 'block',
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  color: 'text.secondary',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  px: 1.5,
                  py: 1,
                }}
              >
                {category}
              </Typography>
              {tools
                .filter((tool) => tool.category === category)
                .map((tool) => (
                  <Box
                    component="button"
                    key={tool.id}
                    onClick={() => onToolSelect(tool.id)}
                    sx={{
                      width: '100%',
                      p: '10px 12px',
                      borderRadius: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      fontSize: '0.9375rem',
                      fontWeight: activeTool === tool.id ? 500 : 400,
                      color: activeTool === tool.id ? '#1d1d1f' : '#515154',
                      bgcolor: activeTool === tool.id ? 'rgba(0,0,0,0.06)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      '&:hover': { bgcolor: 'rgba(0,0,0,0.04)' },
                    }}
                  >
                    {tool.iconSrc ? (
                      <Box
                        component="img"
                        src={tool.iconSrc}
                        alt=""
                        sx={{ width: 26, height: 26, borderRadius: 1, objectFit: 'cover', flex: '0 0 auto' }}
                      />
                    ) : (
                      <Box component="span" sx={{ fontSize: '1.125rem', width: 26, textAlign: 'center', flex: '0 0 auto' }}>
                        {tool.icon}
                      </Box>
                    )}
                    {tool.name}
                  </Box>
                ))}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Main Content */}
      <Box component="main" sx={{ flex: 1, ml: '280px', minHeight: '100vh', '@media (max-width: 768px)': { ml: 0 } }}>
        {children}
      </Box>

    </Box>
  );
}

export { tools };
