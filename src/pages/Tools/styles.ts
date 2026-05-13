import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const StyledTools = styled.div`
  padding: 60px;
  max-width: 1200px;
  margin: 0 auto;
  animation: ${fadeIn} 0.3s ease-out;

  @media (max-width: 768px) {
    padding: 32px 24px;
  }

  .tool-header {
    margin-bottom: 48px;
  }

  .tool-title {
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif;
    font-size: 2.5rem;
    font-weight: 600;
    color: #1d1d1f;
    margin: 0 0 12px 0;
    letter-spacing: -0.025em;
  }

  .tool-desc {
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;
    font-size: 1.125rem;
    color: #86868b;
    margin: 0;
    line-height: 1.5;
  }

  .tool-card {
    background: #f5f5f7;
    border-radius: 20px;
    padding: 32px;
  }

  .placeholder-text {
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;
    font-size: 1rem;
    color: #86868b;
    text-align: center;
    padding: 60px 0;
  }
`;
