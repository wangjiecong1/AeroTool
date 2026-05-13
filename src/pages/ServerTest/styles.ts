import styled from 'styled-components';

export const StyledServerTest = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: #f5f5f7;

  .panel {
    width: min(100%, 560px);
    padding: 36px;
    border: 1px solid rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.08);
  }

  .eyebrow {
    margin: 0 0 12px;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #0071e3;
  }

  h1 {
    margin: 0 0 14px;
    font-size: 2rem;
    line-height: 1.2;
    color: #1d1d1f;
  }

  .desc {
    margin: 0 0 28px;
    color: #515154;
    line-height: 1.7;
  }

  code {
    padding: 2px 6px;
    border-radius: 6px;
    background: #f5f5f7;
    color: #1d1d1f;
  }

  button {
    width: 100%;
    min-height: 44px;
    border: 0;
    border-radius: 8px;
    background: #1d1d1f;
    color: #fff;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }

  button:hover:not(:disabled) {
    transform: translateY(-1px);
  }

  button:disabled {
    cursor: not-allowed;
    opacity: 0.65;
  }

  .result {
    margin: 24px 0 0;
    padding: 16px;
    overflow-x: auto;
    border-radius: 8px;
    background: #0f172a;
    color: #d1fae5;
    font-size: 0.875rem;
    line-height: 1.6;
  }

  .error {
    margin: 18px 0 0;
    color: #b42318;
    line-height: 1.6;
  }

  @media (max-width: 640px) {
    padding: 20px;

    .panel {
      padding: 28px 22px;
    }

    h1 {
      font-size: 1.6rem;
    }
  }
`;
