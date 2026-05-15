import styled from 'styled-components';

export const StyledTravelPersonality = styled.div`
  .quiz-shell {
    display: grid;
    gap: 18px;
  }

  .quiz-topline,
  .result-actions {
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
  }

  .quiz-chip {
    width: fit-content;
    border: 1px solid color-mix(in srgb, var(--type-primary), #ffffff 62%);
    background: var(--type-soft);
    color: var(--type-deep);
    font-weight: 750;
  }

  .quiz-chip.muted {
    background: #ffffff;
    color: #626268;
  }

  .quiz-progress {
    height: 8px;
    border-radius: 999px;
    background: #eceef1;
  }

  .quiz-progress .MuiLinearProgress-bar {
    border-radius: inherit;
    background: linear-gradient(90deg, var(--type-primary), var(--type-accent));
  }

  .question-deck {
    position: relative;
    padding: 0 18px 22px;
    perspective: 1200px;
  }

  .question-deck::before,
  .question-deck::after {
    position: absolute;
    right: 32px;
    left: 32px;
    height: 100%;
    min-height: 410px;
    border: 1px solid color-mix(in srgb, var(--question-focus), #ffffff 72%);
    border-radius: 24px;
    background:
      radial-gradient(circle at 20% 18%, color-mix(in srgb, var(--question-focus), #ffffff 84%), transparent 34%),
      linear-gradient(135deg, #ffffff 0%, color-mix(in srgb, var(--question-focus), #ffffff 94%) 100%);
    box-shadow: 0 18px 48px rgba(24, 33, 58, 0.06);
    content: '';
    pointer-events: none;
    transition: background 220ms ease, border-color 220ms ease;
  }

  .question-deck::before {
    top: 12px;
    z-index: 1;
    transform: scale(0.985);
  }

  .question-deck::after {
    top: 24px;
    z-index: 0;
    transform: scale(0.965);
    opacity: 0.72;
  }

  .question-panel {
    position: relative;
    z-index: 2;
    display: grid;
    gap: 24px;
    min-height: 430px;
    padding: 34px;
    border: 1px solid color-mix(in srgb, var(--question-focus), #ffffff 64%);
    border-radius: 24px;
    background:
      radial-gradient(circle at 15% 18%, color-mix(in srgb, var(--question-focus), #ffffff 74%), transparent 36%),
      radial-gradient(circle at 84% 18%, color-mix(in srgb, var(--question-focus), #ffffff 88%), transparent 28%),
      linear-gradient(135deg, #ffffff 0%, color-mix(in srgb, var(--question-focus), #ffffff 90%) 100%);
    box-shadow: 0 20px 60px color-mix(in srgb, var(--question-focus), transparent 88%);
    animation: question-enter 300ms cubic-bezier(0.2, 0.72, 0.2, 1) both;
    transition: background 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
  }

  .question-panel.is-exiting {
    pointer-events: none;
    animation: card-exit 260ms cubic-bezier(0.4, 0, 0.2, 1) forwards;
  }

  .dimension-chip {
    width: fit-content;
    border: 1px solid color-mix(in srgb, var(--type-primary), #ffffff 58%);
    background: #ffffff;
    color: var(--type-primary);
    font-weight: 800;
  }

  .question-title {
    max-width: 820px;
    margin: 0;
    color: #1d1d1f;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif;
    font-size: clamp(1.6rem, 3.2vw, 2.8rem);
    font-weight: 750;
    line-height: 1.22;
    letter-spacing: 0;
  }

  .axis-strip {
    display: grid;
    grid-template-columns: auto minmax(80px, 1fr) auto;
    align-items: center;
    gap: 14px;
    color: #3f3f46;
    font-size: 0.96rem;
    font-weight: 800;
  }

  .axis-strip i {
    height: 2px;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--axis-left), #d9dce1 50%, var(--axis-right));
  }

  .answer-group {
    display: grid !important;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 10px;
  }

  .answer-group .answer-option {
    min-height: 72px;
    padding: 12px 10px;
    border: 1px solid #e1e4e8 !important;
    border-radius: 14px !important;
    background: rgba(255, 255, 255, 0.78);
    color: #3f3f46;
    font-size: 0.9rem;
    font-weight: 750;
    letter-spacing: 0;
    line-height: 1.25;
    transition: background 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease, transform 180ms ease;
  }

  .answer-group .answer-option:hover {
    transform: translateY(-2px);
    border-color: color-mix(in srgb, var(--option-color), #ffffff 26%) !important;
    background: color-mix(in srgb, var(--option-color), #ffffff 82%);
    color: color-mix(in srgb, var(--option-color), #111827 36%);
    box-shadow: 0 14px 30px color-mix(in srgb, var(--option-color), transparent 82%);
  }

  .answer-group .answer-option.Mui-selected,
  .answer-group .answer-option.Mui-selected:hover {
    border-color: var(--option-color) !important;
    background: var(--option-color);
    color: #ffffff;
    box-shadow: 0 16px 34px color-mix(in srgb, var(--option-color), transparent 76%);
  }

  .answer-group .answer-option.Mui-disabled {
    opacity: 1;
  }

  .quiz-actions {
    justify-content: flex-end;
  }

  .quiz-actions .MuiButton-root,
  .result-actions .MuiButton-root {
    min-height: 42px;
    border-radius: 999px;
    font-weight: 800;
  }

  .quiz-actions .MuiButton-contained {
    background: var(--type-primary);
    box-shadow: 0 12px 28px color-mix(in srgb, var(--type-primary), transparent 76%);
  }

  @keyframes question-enter {
    from {
      opacity: 0;
      transform: translateY(22px) scale(0.985);
    }

    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes card-exit {
    from {
      opacity: 1;
      transform: translateY(0) rotate(0) scale(1);
    }

    to {
      opacity: 0;
      transform: translateY(-74px) rotate(-1.25deg) scale(0.975);
    }
  }

  .quiz-actions .MuiButton-contained:hover {
    background: var(--type-deep);
  }

  .quiz-actions .MuiButton-outlined,
  .result-actions .MuiButton-outlined {
    border-color: color-mix(in srgb, var(--type-primary), #ffffff 35%);
    color: var(--type-primary);
  }

  .type-switcher {
    display: flex;
    gap: 10px;
    margin-bottom: 24px;
    padding: 4px 2px 12px;
    overflow-x: auto;
    scrollbar-width: thin;
  }

  .type-chip {
    flex: 0 0 auto;
    padding: 10px 14px;
    border: 1px solid #e4e4e7;
    border-radius: 999px;
    background: #ffffff;
    color: #515154;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', sans-serif;
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0;
    cursor: pointer;
    transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
  }

  .type-chip:hover {
    transform: translateY(-1px);
    border-color: var(--chip-color);
    color: #1d1d1f;
    background: var(--chip-soft);
  }

  .type-chip.active {
    border-color: var(--chip-color);
    background: var(--chip-color);
    color: #ffffff;
  }

  .result-panel {
    display: grid;
    grid-template-columns: minmax(0, 1.02fr) minmax(230px, 0.62fr) minmax(300px, 0.72fr);
    align-items: center;
    gap: 24px;
    padding: 36px;
    border: 1px solid #e8e8ed;
    border-radius: 24px;
    background:
      radial-gradient(circle at 18% 12%, var(--type-soft), transparent 34%),
      radial-gradient(circle at 75% 16%, rgba(255, 255, 255, 0.82), transparent 28%),
      linear-gradient(135deg, #ffffff 0%, #f7f8fb 100%);
  }

  .result-main {
    min-width: 0;
  }

  .eyebrow {
    display: inline-flex;
    margin-bottom: 18px;
    padding: 6px 10px;
    border-radius: 999px;
    background: rgba(29, 29, 31, 0.06);
    color: #626268;
    font-size: 0.78rem;
    font-weight: 700;
  }

  h2 {
    margin: 0;
    color: #1d1d1f;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif;
    font-size: clamp(2.4rem, 5vw, 4.8rem);
    font-weight: 750;
    line-height: 1.02;
    letter-spacing: 0;
  }

  .formula {
    margin: 14px 0 0;
    color: var(--type-primary);
    font-size: 1rem;
    font-weight: 700;
  }

  .summary {
    max-width: 680px;
    margin: 22px 0 0;
    color: #515154;
    font-size: 1.05rem;
    line-height: 1.85;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 26px;
  }

  .tags span {
    padding: 9px 12px;
    border: 1px solid #e2e2e7;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.78);
    color: #3f3f46;
    font-size: 0.9rem;
    font-weight: 600;
  }

  .visual-stage {
    position: relative;
    display: grid;
    place-items: center;
    min-height: 312px;
    isolation: isolate;
  }

  .visual-stage::before {
    position: absolute;
    inset: 34px 20px 28px;
    z-index: -1;
    border-radius: 47% 53% 45% 55% / 56% 44% 56% 44%;
    background:
      linear-gradient(145deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.42)),
      var(--type-soft);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.86), 0 20px 60px rgba(37, 48, 72, 0.08);
    content: '';
    transform: rotate(-3deg);
  }

  .visual-stage svg {
    width: min(100%, 270px);
    height: auto;
    filter: drop-shadow(0 18px 22px rgba(31, 39, 56, 0.11));
  }

  .visual-stage.has-image::before {
    inset: 24px 14px 20px;
    border-radius: 18px;
    transform: rotate(-1deg);
  }

  .result-image {
    position: relative;
    z-index: 0;
    width: min(100%, 300px);
    aspect-ratio: 1 / 1.16;
    object-fit: cover;
    object-position: center;
    border: 1px solid rgba(255, 255, 255, 0.72);
    border-radius: 18px;
    box-shadow: 0 18px 36px rgba(31, 39, 56, 0.14);
  }

  .visual-label {
    position: absolute;
    top: 10px;
    left: 50%;
    z-index: 1;
    display: inline-flex;
    transform: translateX(-50%) rotate(-2deg);
    padding: 7px 12px;
    border: 1px solid color-mix(in srgb, var(--type-primary), #ffffff 62%);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.84);
    color: var(--type-deep);
    font-size: 0.78rem;
    font-weight: 750;
    white-space: nowrap;
    box-shadow: 0 10px 24px rgba(31, 39, 56, 0.08);
  }

  .score-board {
    align-self: center;
    display: grid;
    gap: 15px;
    padding: 24px;
    border: 1px solid rgba(255, 255, 255, 0.72);
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.68);
    box-shadow: 0 18px 48px rgba(24, 33, 58, 0.08);
    backdrop-filter: blur(16px);
  }

  .score-row {
    display: grid;
    gap: 6px;
  }

  .score-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #515154;
    font-size: 0.9rem;
    font-weight: 650;
  }

  .score-meta strong {
    color: #1d1d1f;
  }

  .score-poles {
    display: flex;
    justify-content: space-between;
    color: #86868b;
    font-size: 0.72rem;
    font-weight: 650;
  }

  .score-track {
    position: relative;
    height: 8px;
    border-radius: 999px;
    background: linear-gradient(90deg, #e4e7e3 0%, #f2f3f2 50%, #e4e7e3 100%);
  }

  .score-fill {
    position: absolute;
    left: var(--score-start);
    display: block;
    width: var(--score-width);
    height: 100%;
    border-radius: inherit;
    background: linear-gradient(90deg, var(--type-primary), var(--type-accent));
    opacity: 0.92;
  }

  .score-center {
    position: absolute;
    top: -4px;
    left: 50%;
    width: 2px;
    height: 16px;
    border-radius: 999px;
    background: rgba(29, 29, 31, 0.2);
    transform: translateX(-50%);
  }

  .score-marker {
    position: absolute;
    top: 50%;
    width: 14px;
    height: 14px;
    border: 2px solid #ffffff;
    border-radius: 999px;
    background: var(--type-primary);
    box-shadow: 0 8px 16px rgba(31, 39, 56, 0.2);
    transform: translate(-50%, -50%);
  }

  .insight-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 16px;
  }

  .insight-block {
    min-height: 150px;
    padding: 22px;
    border: 1px solid #e8e8ed;
    border-radius: 20px;
    background: #ffffff;
  }

  .insight-block span {
    display: block;
    margin-bottom: 12px;
    color: #86868b;
    font-size: 0.82rem;
    font-weight: 700;
  }

  .insight-block p {
    margin: 0;
    color: #2f2f35;
    font-size: 0.98rem;
    line-height: 1.75;
  }

  @media (max-width: 1100px) {
    .result-panel {
      grid-template-columns: minmax(0, 1fr) minmax(250px, 0.72fr);
    }

    .result-main {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 980px) {
    .insight-grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 640px) {
    .question-deck {
      padding: 0 8px 16px;
    }

    .question-deck::before,
    .question-deck::after {
      right: 16px;
      left: 16px;
      min-height: 360px;
      border-radius: 20px;
    }

    .question-panel {
      min-height: 0;
      padding: 24px 18px;
      border-radius: 20px;
    }

    .answer-group {
      grid-template-columns: 1fr;
    }

    .answer-group .answer-option {
      min-height: 50px;
    }

    .result-panel {
      grid-template-columns: 1fr;
      padding: 26px 20px;
      border-radius: 20px;
    }

    .visual-stage {
      min-height: 260px;
      order: -1;
    }

    .visual-stage svg {
      width: min(100%, 230px);
    }

    .result-image {
      width: min(100%, 250px);
    }

    .score-board {
      padding: 20px;
    }

    .insight-block {
      min-height: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .question-panel,
    .question-panel.is-exiting,
    .answer-group .answer-option {
      animation: none;
      transition: none;
    }
  }
`;
