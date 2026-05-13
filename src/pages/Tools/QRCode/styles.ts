import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

export const StyledQRCode = styled.div`
  animation: ${fadeIn} 0.15s ease-out;
`;


export const GeneratorContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #515154;
  }

  textarea,
  input[type='text'] {
    padding: 12px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 10px;
    font-size: 1rem;
    resize: vertical;
    font-family: inherit;

    &:focus {
      border-color: #1d1d1f;
      outline: none;
    }
  }

  select {
    padding: 12px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 10px;
    font-size: 1rem;
    font-family: inherit;
    background: #fff;
    cursor: pointer;

    &:focus {
      border-color: #1d1d1f;
      outline: none;
    }
  }
`;

export const OptionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
`;

export const ColorInput = styled.input`
  width: 50px;
  height: 50px;
  padding: 0;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  cursor: pointer;
  background: none;
`;

export const QrOutput = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: #f5f5f7;
  border-radius: 16px;

  img {
    max-width: 100%;
    border-radius: 8px;
  }
`;

export const GenerateBtn = styled.button`
  padding: 12px 24px;
  background: #1d1d1f;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #2d2d2f;
  }

  &:disabled {
    background: #d2d2d7;
    cursor: not-allowed;
  }
`;

export const DownloadBtn = styled.button`
  padding: 10px 20px;
  background: #1d1d1f;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: #2d2d2f;
  }
`;

export const SectionTitle = styled.div`
  font-size: 0.9375rem;
  font-weight: 600;
  color: #1d1d1f;
  margin-top: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
`;

export const AdvancedToggle = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #f5f5f7;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 500;
  color: #515154;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #e8e8ed;
  }

  &.active {
    background: #f5f5f7;
    border-color: #1d1d1f;
    color: #1d1d1f;
  }
`;

export const AdvancedPanel = styled.div<{ $open: boolean }>`
  display: ${(props) => (props.$open ? 'flex' : 'none')};
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  background: #fafafa;
  border-radius: 12px;
  border: 1px solid rgba(0, 0, 0, 0.05);
`;

export const DecoderContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const DropZone = styled.div`
  border: 2px dashed #d2d2d7;
  border-radius: 16px;
  padding: 40px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #1d1d1f;
    background: rgba(0, 0, 0, 0.02);
  }

  .preview-image {
    max-width: 100%;
    max-height: 300px;
    border-radius: 8px;
  }

  .drop-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .drop-icon {
    font-size: 2rem;
  }

  .drop-hint {
    font-size: 0.8125rem;
    color: #86868b;
  }
`;

export const ResultDisplay = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: 0.875rem;
    font-weight: 500;
    color: #515154;
  }

  textarea {
    padding: 12px;
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 10px;
    font-size: 1rem;
    resize: none;
    background: #f5f5f7;
    font-family: inherit;
  }
`;

export const CopyBtn = styled.button`
  padding: 10px 20px;
  background: #34c759;
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 0.9375rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;
  align-self: flex-start;

  &:hover {
    background: #2db84d;
  }
`;

export const ErrorMessage = styled.div`
  padding: 12px 16px;
  background: #ffebe9;
  color: #d32f2f;
  border-radius: 10px;
  font-size: 0.875rem;
`;
