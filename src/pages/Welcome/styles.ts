import styled, { keyframes } from 'styled-components';

const riseIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const starDrift = keyframes`
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-48px, 34px, 0);
  }
`;

const starTwinkle = keyframes`
  0%,
  100% {
    opacity: 0.22;
    transform: scale(0.82);
  }
  48% {
    opacity: 0.86;
    transform: scale(1);
  }
`;

const pointerStarPulse = keyframes`
  0%,
  100% {
    opacity: 0.46;
    filter: drop-shadow(0 0 4px rgba(126, 244, 255, 0.28));
  }
  50% {
    opacity: 0.86;
    filter: drop-shadow(0 0 8px rgba(126, 244, 255, 0.48));
  }
`;

const veilMove = keyframes`
  0%,
  100% {
    opacity: 0.34;
    transform: translate3d(-1.5%, 0, 0);
  }
  50% {
    opacity: 0.56;
    transform: translate3d(1.5%, 0, 0);
  }
`;

const mistLift = keyframes`
  0%,
  100% {
    opacity: 0.36;
    transform: translate3d(-50%, 0, 0);
  }
  50% {
    opacity: 0.58;
    transform: translate3d(-50%, -8px, 0);
  }
`;

const writeText = keyframes`
  to {
    stroke-dashoffset: 0;
  }
`;

const revealFill = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const writeTrail = keyframes`
  to {
    stroke-dashoffset: 0;
  }
`;

const tipFade = keyframes`
  0%,
  84% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
`;

const buttonSheen = keyframes`
  from {
    transform: translateX(-130%) skewX(-18deg);
  }
  to {
    transform: translateX(130%) skewX(-18deg);
  }
`;

export const StyledWelcome = styled.div`
  --pointer-x: 50%;
  --pointer-y: 48%;
  --pointer-alpha: 0;

  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  isolation: isolate;
  background:
    radial-gradient(ellipse at 38% 38%, rgba(22, 60, 76, 0.42), transparent 40%),
    radial-gradient(ellipse at 50% 82%, rgba(34, 96, 113, 0.18), transparent 36%),
    linear-gradient(180deg, rgba(4, 9, 18, 0.96) 0%, rgba(2, 5, 12, 0.99) 58%, #020307 100%),
    #020307;
  color: #ffffff;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background:
      linear-gradient(115deg, transparent 12%, rgba(105, 239, 255, 0.068) 38%, transparent 50%),
      linear-gradient(246deg, transparent 18%, rgba(255, 220, 155, 0.038) 48%, transparent 62%);
    mix-blend-mode: screen;
    opacity: 0.8;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0, transparent 1px);
    background-size: 100% 5px;
    opacity: 0.075;
    pointer-events: none;
  }

  .aero-scene {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
  }

  .backdrop-depth {
    position: absolute;
    inset: -18% -12%;
    background:
      radial-gradient(ellipse at 48% 40%, rgba(32, 78, 98, 0.24), transparent 43%),
      radial-gradient(ellipse at 50% 100%, rgba(8, 22, 35, 0.76), transparent 50%),
      linear-gradient(112deg, transparent 0%, rgba(255, 255, 255, 0.025) 45%, transparent 54%);
    filter: blur(2px);
  }

  .light-veil {
    position: absolute;
    inset: 0;
    background:
      linear-gradient(100deg, transparent 0%, rgba(102, 235, 255, 0.075) 46%, transparent 58%),
      linear-gradient(76deg, transparent 20%, rgba(255, 255, 255, 0.034) 51%, transparent 64%);
    mask-image: linear-gradient(180deg, transparent 0%, #000 28%, #000 62%, transparent 100%);
    animation: ${veilMove} 7s ease-in-out infinite;
  }

  .star-field {
    position: absolute;
    inset: -10%;
    background-image:
      radial-gradient(circle, rgba(255, 255, 255, 0.7) 0 1px, transparent 1.6px),
      radial-gradient(circle, rgba(126, 244, 255, 0.52) 0 1px, transparent 1.8px),
      radial-gradient(circle, rgba(255, 228, 170, 0.4) 0 1px, transparent 1.7px);
    background-size: 180px 180px, 280px 280px, 420px 420px;
    background-position: 18px 42px, 90px 14px, 28px 110px;
    mask-image: radial-gradient(ellipse at 50% 44%, #000 0%, transparent 78%);
    opacity: 0.12;
    animation: ${starDrift} 24s linear infinite;
  }

  .star-glints {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 14% 12%, rgba(232, 252, 255, 0.78) 0 1px, transparent 2.4px),
      radial-gradient(circle at 41% 8%, rgba(126, 244, 255, 0.72) 0 1.2px, transparent 2.8px),
      radial-gradient(circle at 73% 13%, rgba(232, 252, 255, 0.62) 0 1px, transparent 2.4px),
      radial-gradient(circle at 8% 31%, rgba(126, 244, 255, 0.5) 0 1px, transparent 2.5px),
      radial-gradient(circle at 34% 32%, rgba(232, 252, 255, 0.56) 0 1.2px, transparent 2.9px),
      radial-gradient(circle at 64% 34%, rgba(126, 244, 255, 0.58) 0 1px, transparent 2.6px),
      radial-gradient(circle at 91% 30%, rgba(232, 252, 255, 0.54) 0 1px, transparent 2.4px),
      radial-gradient(circle at 18% 72%, rgba(126, 244, 255, 0.42) 0 1px, transparent 2.7px),
      radial-gradient(circle at 78% 74%, rgba(232, 252, 255, 0.48) 0 1px, transparent 2.5px);
    filter: drop-shadow(0 0 5px rgba(126, 244, 255, 0.42));
    opacity: 0.42;
    animation: ${starTwinkle} 4.8s ease-in-out infinite;
  }

  .pointer-stars {
    position: absolute;
    inset: -8%;
    background-image:
      radial-gradient(circle, rgba(242, 254, 255, 0.86) 0 1px, transparent 1.9px),
      radial-gradient(circle, rgba(126, 244, 255, 0.64) 0 1.1px, transparent 2.2px),
      radial-gradient(circle, rgba(242, 254, 255, 0.46) 0 0.8px, transparent 1.8px),
      radial-gradient(circle, rgba(126, 244, 255, 0.34) 0 0.9px, transparent 2px);
    background-size: 128px 128px, 186px 186px, 246px 246px, 318px 318px;
    background-position: 18px 22px, 76px 44px, 34px 118px, 140px 88px;
    mask-image:
      radial-gradient(circle at var(--pointer-x) var(--pointer-y), #000 0 92px, rgba(0, 0, 0, 0.72) 132px, transparent 210px);
    mix-blend-mode: screen;
    opacity: calc(var(--pointer-alpha) * 0.72);
    animation: ${pointerStarPulse} 2.8s ease-in-out infinite;
    transition: opacity 0.28s ease;
  }

  .pointer-stars::before,
  .pointer-stars::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle, rgba(255, 255, 255, 0.9) 0 1.2px, transparent 2.4px),
      radial-gradient(circle, rgba(126, 244, 255, 0.72) 0 1px, transparent 2.2px),
      radial-gradient(circle, rgba(255, 232, 185, 0.42) 0 0.9px, transparent 2px);
    background-size: 212px 212px, 272px 272px, 360px 360px;
    background-position: 112px 52px, 26px 154px, 182px 96px;
    opacity: 0.58;
  }

  .pointer-stars::before {
    mask-image: radial-gradient(circle at var(--pointer-x) var(--pointer-y), #000 0 52px, rgba(0, 0, 0, 0.6) 98px, transparent 158px);
    animation: ${starTwinkle} 3.6s ease-in-out infinite;
  }

  .pointer-stars::after {
    mask-image: radial-gradient(circle at var(--pointer-x) var(--pointer-y), transparent 0 44px, #000 74px, rgba(0, 0, 0, 0.54) 132px, transparent 196px);
    animation: ${starTwinkle} 5.2s ease-in-out -1.4s infinite;
  }

  .ground-mist {
    position: absolute;
    left: 50%;
    bottom: 1%;
    width: min(1120px, 88vw);
    height: 250px;
    background:
      radial-gradient(ellipse at 38% 28%, rgba(64, 148, 174, 0.12), transparent 44%),
      radial-gradient(ellipse at 58% 20%, rgba(255, 231, 182, 0.06), transparent 34%);
    filter: blur(16px);
    transform: translateX(-50%);
    animation: ${mistLift} 7.5s ease-in-out infinite;
  }

  .content {
    position: relative;
    z-index: 4;
    width: min(920px, calc(100% - 40px));
    text-align: center;
  }

  .label {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 0.2rem;
    padding: 8px 13px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.045);
    color: rgba(239, 247, 255, 0.66);
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0;
    text-transform: uppercase;
    backdrop-filter: blur(18px);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
    animation: ${riseIn} 0.72s ease-out forwards;
    opacity: 0;
  }

  .label::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: #7ef4ff;
    box-shadow: 0 0 15px rgba(126, 244, 255, 0.78);
  }

  .title {
    margin: 0 auto 0.6rem;
    font-size: 0;
    line-height: 1;
    animation: ${riseIn} 0.86s ease-out 0.05s forwards;
    opacity: 0;
  }

  .wordmark {
    width: min(840px, 100%);
    height: auto;
    overflow: visible;
  }

  .wordmark text {
    font-family: 'Segoe Script', 'Brush Script MT', 'Snell Roundhand', 'Segoe UI', cursive;
    font-size: 145px;
    font-weight: 400;
    letter-spacing: 0;
    dominant-baseline: middle;
  }

  .wordmark-shadow {
    fill: transparent;
    stroke: rgba(126, 244, 255, 0.14);
    stroke-width: 7px;
    filter: blur(20px);
    transform: translateY(10px);
  }

  .wordmark-guide {
    fill: transparent;
    stroke: rgba(230, 250, 255, 0.12);
    stroke-width: 1.1px;
    stroke-linecap: round;
    stroke-linejoin: round;
    opacity: 0.55;
  }

  .wordmark-stroke {
    fill: transparent;
    stroke: url(#wordmarkStroke);
    stroke-width: 2.25px;
    stroke-linecap: round;
    stroke-linejoin: round;
    stroke-dasharray: 1600;
    stroke-dashoffset: 1600;
    animation: ${writeText} 3.2s cubic-bezier(0.6, 0, 0.13, 1) 0.14s forwards;
  }

  .wordmark-fill {
    fill: url(#wordmarkFill);
    opacity: 0;
    animation: ${revealFill} 1.1s ease-out 2.64s forwards;
  }

  .writing-trail {
    fill: none;
    stroke: rgba(126, 244, 255, 0.8);
    stroke-width: 1.05px;
    stroke-linecap: round;
    stroke-dasharray: 860;
    stroke-dashoffset: 860;
    filter: drop-shadow(0 0 8px rgba(126, 244, 255, 0.55));
    opacity: 0.36;
    animation: ${writeTrail} 3.05s cubic-bezier(0.58, 0, 0.15, 1) 0.2s forwards;
  }

  .writing-tip {
    fill: #f8feff;
    filter: drop-shadow(0 0 10px rgba(126, 244, 255, 0.82)) drop-shadow(0 0 24px rgba(126, 244, 255, 0.34));
    opacity: 0;
    animation: ${tipFade} 3.22s ease-out 0.2s forwards;
  }

  .subtitle {
    max-width: 620px;
    margin: 0 auto;
    color: rgba(232, 241, 255, 0.72);
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 1.1rem;
    font-weight: 400;
    line-height: 1.75;
    letter-spacing: 0;
    animation: ${riseIn} 0.78s ease-out 2.7s forwards;
    opacity: 0;
  }

  .button-group {
    display: flex;
    justify-content: center;
    gap: 0.8rem;
    margin-top: 2.35rem;
    animation: ${riseIn} 0.78s ease-out 2.84s forwards;
    opacity: 0;
  }

  .button-primary,
  .button-secondary {
    position: relative;
    min-width: 126px;
    padding: 0.86rem 1.48rem;
    border-radius: 999px;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 0;
    cursor: pointer;
    outline: none;
    overflow: hidden;
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease, background 0.24s ease;
  }

  .button-primary {
    border: 1px solid rgba(255, 255, 255, 0.82);
    background: rgba(255, 255, 255, 0.95);
    color: #02050c;
    box-shadow: 0 15px 42px rgba(90, 231, 255, 0.18);
  }

  .button-primary::after {
    content: '';
    position: absolute;
    inset: -20% -45%;
    background: linear-gradient(90deg, transparent, rgba(126, 244, 255, 0.5), transparent);
    transform: translateX(-130%) skewX(-18deg);
  }

  .button-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 18px 52px rgba(90, 231, 255, 0.26);
  }

  .button-primary:hover::after {
    animation: ${buttonSheen} 0.72s ease;
  }

  .button-secondary {
    border: 1px solid rgba(255, 255, 255, 0.18);
    background: rgba(255, 255, 255, 0.055);
    color: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(18px);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }

  .button-secondary:hover {
    transform: translateY(-2px);
    border-color: rgba(126, 244, 255, 0.42);
    background: rgba(126, 244, 255, 0.08);
    box-shadow: 0 14px 38px rgba(90, 231, 255, 0.13), inset 0 1px 0 rgba(255, 255, 255, 0.08);
  }

  .button-primary:active,
  .button-secondary:active {
    transform: translateY(0) scale(0.98);
  }

  .icp-footer {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 1.5rem;
    z-index: 4;
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 0.75rem;
  }

  .icp-footer a {
    color: rgba(255, 255, 255, 0.38);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .icp-footer a:hover {
    color: rgba(255, 255, 255, 0.72);
  }

  @media (max-width: 900px) {
    .wordmark text {
      font-size: 118px;
    }

    .subtitle {
      font-size: 1.04rem;
    }
  }

  @media (max-width: 640px) {
    justify-content: center;

    .content {
      width: min(100% - 30px, 520px);
    }

    .label {
      margin-bottom: 0.6rem;
      font-size: 0.7rem;
    }

    .wordmark {
      width: 108%;
      margin-left: -4%;
    }

    .wordmark text {
      font-size: 120px;
    }

    .subtitle {
      max-width: 340px;
      font-size: 0.98rem;
      line-height: 1.66;
    }

    .button-group {
      flex-direction: column;
      align-items: stretch;
      width: min(100%, 320px);
      margin: 2.1rem auto 0;
    }

    .button-primary,
    .button-secondary {
      width: 100%;
    }

  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
    }
  }
`;
