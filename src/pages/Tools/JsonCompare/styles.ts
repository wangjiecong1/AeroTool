import styled from 'styled-components';

export const StyledJsonCompare = styled.div`
  .json-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 20px;
    align-items: stretch;
  }

  .json-grid.single {
    grid-template-columns: minmax(0, 1fr);
  }

  .editor-panel {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .diff-editor {
    overflow: hidden;
    border: 1px solid #d0d7de;
    border-radius: 8px;
    background: #ffffff;
  }

  .diff-header {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    border-bottom: 1px solid #d0d7de;
    background: #f6f8fa;
    color: #24292f;
    font-size: 0.875rem;
    font-weight: 600;
  }

  .diff-header span {
    padding: 10px 14px;
  }

  .diff-header span + span {
    border-left: 1px solid #d0d7de;
  }

  .diff-body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    max-height: 560px;
    overflow: auto;
    background: #ffffff;
  }

  .diff-pane {
    min-width: 0;
  }

  .diff-pane + .diff-pane {
    border-left: 1px solid #d0d7de;
  }

  .diff-row {
    display: grid;
    grid-template-columns: 48px minmax(0, 1fr);
    min-height: 28px;
    color: #24292f;
    font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
    font-size: 0.8125rem;
    line-height: 1.55;
  }

  .diff-row code {
    display: block;
    min-width: 0;
    padding: 4px 12px;
    white-space: pre-wrap;
    word-break: break-word;
    font-family: inherit;
  }

  .line-number {
    padding: 4px 10px;
    text-align: right;
    color: #6e7781;
    background: #f6f8fa;
    border-right: 1px solid #d8dee4;
    user-select: none;
  }

  .diff-row.added {
    background: #e6ffec;
  }

  .diff-row.added .line-number {
    background: #ccffd8;
    color: #1a7f37;
  }

  .diff-row.removed {
    background: #ffebe9;
  }

  .diff-row.removed .line-number {
    background: #ffd7d5;
    color: #cf222e;
  }

  .diff-row.changed {
    background: #fff8c5;
  }

  .diff-row.changed .line-number {
    background: #fae17d;
    color: #9a6700;
  }

  .diff-row.type {
    background: #ddf4ff;
  }

  .diff-row.type .line-number {
    background: #b6e3ff;
    color: #0969da;
  }

  @media (max-width: 960px) {
    .json-grid,
    .json-grid.single,
    .diff-header,
    .diff-body {
      grid-template-columns: 1fr;
    }

    .diff-header span + span,
    .diff-pane + .diff-pane {
      border-left: none;
      border-top: 1px solid #d0d7de;
    }
  }
`;
