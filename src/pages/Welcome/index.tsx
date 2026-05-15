import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StyledWelcome } from './styles';

const writingPath =
  'M 150 118 C 236 70, 314 76, 392 110 S 544 148, 636 98 S 748 70, 816 112';

export default function Welcome() {
  const navigate = useNavigate();
  const enterTools = () => {
    localStorage.setItem('has_visited_before', '1');
    navigate('/tools/qr-code');
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - left) / width) * 100;
    const y = ((event.clientY - top) / height) * 100;

    event.currentTarget.style.setProperty('--pointer-x', `${x}%`);
    event.currentTarget.style.setProperty('--pointer-y', `${y}%`);
    event.currentTarget.style.setProperty('--pointer-alpha', '1');
  };

  const resetPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--pointer-x', '50%');
    event.currentTarget.style.setProperty('--pointer-y', '48%');
    event.currentTarget.style.setProperty('--pointer-alpha', '0');
  };

  return (
    <StyledWelcome onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <div className="aero-scene" aria-hidden="true">
        <div className="backdrop-depth" />
        <div className="light-veil" />
        <div className="star-field" />
        <div className="star-glints" />
        <div className="pointer-stars" />
        <div className="ground-mist" />
      </div>

      <div className="content">
        <span className="label">Smart Utility Lab</span>
        <h1 className="title" aria-label="AeroTool">
          <svg className="wordmark" viewBox="0 0 920 220" role="img" aria-hidden="true">
            <defs>
              <linearGradient id="wordmarkStroke" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#f8fbff" />
                <stop offset="48%" stopColor="#7ef4ff" />
                <stop offset="100%" stopColor="#f9fbff" />
              </linearGradient>
              <linearGradient id="wordmarkFill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.78)" />
                <stop offset="48%" stopColor="rgba(216,245,255,0.66)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.76)" />
              </linearGradient>
              <filter id="wordmarkGlow" x="-24%" y="-44%" width="148%" height="188%">
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feColorMatrix
                  in="blur"
                  type="matrix"
                  values="0 0 0 0 0.22 0 0 0 0 0.88 0 0 0 0 1 0 0 0 0.72 0"
                />
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <text className="wordmark-shadow" x="50%" y="124" textAnchor="middle">
              AeroTool
            </text>
            <text className="wordmark-guide" x="50%" y="124" textAnchor="middle">
              AeroTool
            </text>
            <text className="wordmark-stroke" x="50%" y="124" textAnchor="middle" filter="url(#wordmarkGlow)">
              AeroTool
            </text>
            <text className="wordmark-fill" x="50%" y="124" textAnchor="middle">
              AeroTool
            </text>
            <path className="writing-trail" d={writingPath} />
            <circle className="writing-tip" r="5">
              <animateMotion dur="2.9s" begin="0.18s" fill="freeze" path={writingPath} />
            </circle>
          </svg>
        </h1>
        <p className="subtitle">
          简洁、高效、专注的在线工具集合。把日常任务交给更轻盈的界面，
          让工作从打开的第一秒就进入状态。
        </p>
        <div className="button-group">
          <button className="button-primary" onClick={enterTools}>
            开始使用
          </button>
          <button className="button-secondary" onClick={enterTools}>
            探索工具
          </button>
        </div>
      </div>

      <footer className="icp-footer">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="nofollow noreferrer">
          浙ICP备2026027290号-1
        </a>
      </footer>
    </StyledWelcome>
  );
}
