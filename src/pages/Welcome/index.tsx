import React from 'react';
import { useNavigate } from 'react-router-dom';
import { StyledWelcome } from './styles';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <StyledWelcome>
      <div className="content">
        <span className="label">工具集</span>
        <h1 className="title">效率工具箱</h1>
        <p className="subtitle">
          简洁高效的在线工具，帮助你快速完成日常任务，
          告别繁琐，享受流畅的工作体验。
        </p>
        <div className="button-group">
          <button className="button-primary" onClick={() => {
          localStorage.setItem('has_visited_before', '1');
          navigate('/tools/qr-code');
        }}>开始使用</button>
          <button className="button-secondary">了解更多</button>
        </div>
      </div>

      <div className="scroll-indicator">
        <span className="scroll-text">向下滚动</span>
        <div className="scroll-line" />
      </div>

      <footer className="icp-footer">
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="nofollow noreferrer">
          浙ICP备2026027290号-1
        </a>
      </footer>
    </StyledWelcome>
  );
}
