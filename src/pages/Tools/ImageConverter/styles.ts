import styled from 'styled-components';

export const StyledImageConverter = styled.div`
  .converter-shell {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 320px;
    gap: 24px;
  }

  .upload-zone {
    border: 1px dashed #c9c9cf;
    border-radius: 8px;
    background: #fafafa;
    min-height: 360px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    cursor: pointer;
    transition: border-color 0.2s ease, background 0.2s ease;
  }

  .upload-zone:hover {
    border-color: #1d1d1f;
    background: #f5f5f7;
  }

  .editor-stage {
    min-height: 360px;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: auto;
    background:
      linear-gradient(45deg, #f1f1f3 25%, transparent 25%),
      linear-gradient(-45deg, #f1f1f3 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #f1f1f3 75%),
      linear-gradient(-45deg, transparent 75%, #f1f1f3 75%);
    background-size: 18px 18px;
    background-position: 0 0, 0 9px, 9px -9px, -9px 0;
    border: 1px solid #ececf0;
    border-radius: 8px;
    padding: 16px;
  }

  .image-wrap {
    position: relative;
    line-height: 0;
    user-select: none;
    touch-action: none;
  }

  .source-image {
    display: block;
    max-width: min(100%, 760px);
    max-height: 640px;
    width: auto;
    height: auto;
  }

  .crop-box {
    position: absolute;
    border: 2px solid #ffffff;
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.35), 0 0 0 9999px rgba(0, 0, 0, 0.48);
    cursor: move;
    pointer-events: auto;
  }

  .crop-box::before,
  .crop-box::after {
    content: '';
    position: absolute;
    background: rgba(255, 255, 255, 0.78);
  }

  .crop-box::before {
    left: 33.33%;
    right: 33.33%;
    top: 0;
    bottom: 0;
    border-left: 1px solid rgba(255, 255, 255, 0.78);
    border-right: 1px solid rgba(255, 255, 255, 0.78);
    background: transparent;
  }

  .crop-box::after {
    top: 33.33%;
    bottom: 33.33%;
    left: 0;
    right: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.78);
    border-bottom: 1px solid rgba(255, 255, 255, 0.78);
    background: transparent;
  }

  .crop-handle {
    position: absolute;
    width: 14px;
    height: 14px;
    border: 2px solid #1d1d1f;
    background: #ffffff;
    border-radius: 50%;
    z-index: 2;
  }

  .crop-handle.nw {
    left: -8px;
    top: -8px;
    cursor: nwse-resize;
  }

  .crop-handle.ne {
    right: -8px;
    top: -8px;
    cursor: nesw-resize;
  }

  .crop-handle.sw {
    left: -8px;
    bottom: -8px;
    cursor: nesw-resize;
  }

  .crop-handle.se {
    right: -8px;
    bottom: -8px;
    cursor: nwse-resize;
  }

  .preview-image {
    width: 100%;
    max-height: 220px;
    object-fit: contain;
    border: 1px solid #ececf0;
    border-radius: 8px;
    background: #fafafa;
  }

  @media (max-width: 960px) {
    .converter-shell {
      grid-template-columns: 1fr;
    }

    .source-image {
      max-width: 100%;
      max-height: 520px;
    }
  }
`;
