import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StyledWelcome } from './styles';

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
    const dx = x - 50;
    const dy = y - 50;

    event.currentTarget.style.setProperty('--pointer-x', `${x}%`);
    event.currentTarget.style.setProperty('--pointer-y', `${y}%`);
    event.currentTarget.style.setProperty('--tilt-z', `${dx * 0.045}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${dy * -0.02}deg`);
  };

  const resetPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--pointer-x', '50%');
    event.currentTarget.style.setProperty('--pointer-y', '48%');
    event.currentTarget.style.setProperty('--tilt-z', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <StyledWelcome onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <div className="aero-scene" aria-hidden="true">
        <div className="star-field star-field-one" />
        <div className="star-field star-field-two" />
        <div className="cursor-glow" />
        <div className="cursor-reticle" />
        <div className="grid-floor" />
        <div className="horizon-line" />
        <div className="radar-ring ring-one" />
        <div className="radar-ring ring-two" />
        <div className="radar-ring ring-three" />
        <div className="flight-path path-one" />
        <div className="flight-path path-two" />
        <div className="tool-chip chip-json">JSON</div>
        <div className="tool-chip chip-qr">QR</div>
        <div className="tool-chip chip-img">IMG</div>
        <div className="tool-chip chip-doc">DOC</div>
      </div>

      <div className="content">
        <span className="label">Smart Utility Lab</span>
        <h1 className="title">AeroTool</h1>
        <p className="subtitle">
          简洁高效的在线工具，帮助你快速完成日常任务，
          告别繁琐，享受流畅的工作体验。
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
