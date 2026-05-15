import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, SpeedDial, SpeedDialAction, SpeedDialIcon, Snackbar, Alert, Tooltip } from '@mui/material';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import ShareIcon from '@mui/icons-material/Share';
import Layout from '../../components/Layout';
import CommandPalette from '../../components/CommandPalette';
import { StyledTools } from './styles';
import { tools } from './tools';
import QRCode from './QRCode';
import ImageConverter from './ImageConverter';
import JsonCompare from './JsonCompare';
import TravelPersonality from './TravelPersonality';

export default function Tools() {
  const { toolId } = useParams<{ toolId: string }>();
  const navigate = useNavigate();
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });

  const activeTool = toolId || 'qr-code';
  const currentTool = tools.find((t) => t.id === activeTool) || tools[0];
  const isCurrentFavorite = isFavorite.includes(currentTool.id);

  useEffect(() => {
    if (!toolId) {
      navigate('/tools/qr-code', { replace: true });
    }
  }, [toolId, navigate]);

  const handleToolSelect = (id: string) => {
    navigate(`/tools/${id}`);
  };

  const handleToggleFavorite = () => {
    const newFavorites = isCurrentFavorite
      ? isFavorite.filter((id: string) => id !== currentTool.id)
      : [...isFavorite, currentTool.id];
    setIsFavorite(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    setSnackbar({
      open: true,
      message: isCurrentFavorite ? '已从收藏夹移除' : '已添加到收藏夹',
    });
  };

  const handleShare = async () => {
    const url = window.location.href;
    const shareData = {
      title: currentTool.title,
      text: currentTool.desc,
      url,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // 用户取消分享
      }
    } else {
      await navigator.clipboard.writeText(`${currentTool.title} - ${url}`);
      setSnackbar({ open: true, message: '链接已复制到剪贴板' });
    }
  };

  return (
    <>
      <Layout
        activeTool={activeTool}
        onToolSelect={handleToolSelect}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
      >
        <StyledTools>
          <div className="tool-header">
            <h1 className="tool-title">{currentTool.title}</h1>
            <p className="tool-desc">{currentTool.desc}</p>
          </div>

          {activeTool === 'travel-personality' ? (
            <TravelPersonality />
          ) : (
            <Card sx={{ borderRadius: 3, boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
              <CardContent sx={{ p: 4, '&:last-child': { pb: 4 } }}>
                {activeTool === 'qr-code' && <QRCode />}
                {activeTool === 'img-webp' && <ImageConverter />}
                {activeTool === 'doc-diff' && <JsonCompare />}
                {activeTool !== 'qr-code' && activeTool !== 'img-webp' && activeTool !== 'doc-diff' && (
                  <p className="placeholder-text">
                    工具界面开发中... <br />
                    选择左侧或使用 ⌘K 搜索切换工具
                  </p>
                )}
              </CardContent>
            </Card>
          )}
        </StyledTools>
      </Layout>

      <SpeedDial
        ariaLabel="工具操作"
        sx={{ position: 'fixed', bottom: 32, right: 32 }}
        icon={<SpeedDialIcon />}
      >
        <SpeedDialAction
          icon={<Tooltip title={isCurrentFavorite ? '取消收藏' : '添加收藏'}><BookmarkIcon color={isCurrentFavorite ? 'error' : 'action'} /></Tooltip>}
          onClick={handleToggleFavorite}
        />
        <SpeedDialAction
          icon={<Tooltip title="分享链接"><ShareIcon /></Tooltip>}
          onClick={handleShare}
        />
      </SpeedDial>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" variant="filled">{snackbar.message}</Alert>
      </Snackbar>

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        tools={tools}
        onSelect={(toolId) => {
          handleToolSelect(toolId);
          setIsPaletteOpen(false);
        }}
      />
    </>
  );
}
