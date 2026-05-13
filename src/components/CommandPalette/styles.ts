import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const slideUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(16px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

export const StyledCommandPalette = styled.div`
  .overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 200;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 15vh;
    animation: ${fadeIn} 0.15s ease-out;
    will-change: opacity;
  }

  .palette {
    width: 100%;
    max-width: 640px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    animation: ${slideUp} 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    will-change: transform;
    transform: translateZ(0);
  }

  .search-container {
    padding: 14px 16px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .search-icon {
    font-size: 1.125rem;
    opacity: 0.5;
  }

  .search-input {
    flex: 1;
    border: none;
    outline: none;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;
    font-size: 1rem;
    color: #1d1d1f;
    background: transparent;

    &::placeholder {
      color: #86868b;
    }
  }

  .results {
    max-height: 380px;
    overflow-y: auto;
    padding: 6px;
  }

  .result-group {
    margin-bottom: 4px;
  }

  .result-group-title {
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;
    font-size: 0.6875rem;
    font-weight: 600;
    color: #86868b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    padding: 8px 10px 4px;
  }

  .result-item {
    width: 100%;
    padding: 9px 10px;
    background: transparent;
    border: none;
    border-radius: 8px;
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;
    font-size: 0.9375rem;
    color: #1d1d1f;
    text-align: left;
    transition: background 0.1s ease, transform 0.1s ease;
    transform: translateZ(0);
    will-change: background;

    &:hover {
      background: rgba(0, 0, 0, 0.04);
    }
  }

  .result-icon {
    font-size: 1rem;
    width: 24px;
    height: 24px;
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .result-icon-image {
    border-radius: 6px;
    object-fit: cover;
  }

  .result-name {
    flex: 1;
  }

  .result-category {
    font-size: 0.8125rem;
    color: #86868b;
  }

  .footer {
    padding: 10px 16px;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .footer-hint {
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif;
    font-size: 0.75rem;
    color: #86868b;
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .footer-key {
    background: #f5f5f7;
    padding: 2px 5px;
    border-radius: 4px;
    font-family: inherit;
    font-size: 0.6875rem;
  }

  @media (max-width: 680px) {
    .palette {
      max-width: calc(100% - 32px);
      margin: 0 16px;
    }
  }
`;
