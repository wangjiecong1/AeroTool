import styled, { keyframes } from 'styled-components';

const riseIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(24px);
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
    transform: translate3d(-90px, 80px, 0);
  }
`;

const gridMove = keyframes`
  from {
    background-position: center 0, center 0;
  }
  to {
    background-position: center 72px, center 72px;
  }
`;

const ringSpin = keyframes`
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
`;

const ringPulse = keyframes`
  0%,
  100% {
    opacity: 0.34;
    transform: translate(-50%, -50%) scale(0.98);
  }
  50% {
    opacity: 0.8;
    transform: translate(-50%, -50%) scale(1.04);
  }
`;

const pathFlow = keyframes`
  to {
    stroke-dashoffset: -180;
  }
`;

const chipFloat = keyframes`
  0%,
  100% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(0, -14px, 0);
  }
`;

const titleSweep = keyframes`
  from {
    background-position: -160% center;
  }
  to {
    background-position: 160% center;
  }
`;

export const StyledWelcome = styled.div`
  --pointer-x: 50%;
  --pointer-y: 48%;
  --tilt-z: 0deg;
  --tilt-y: 0deg;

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
    linear-gradient(180deg, rgba(4, 8, 14, 0.9) 0%, rgba(2, 3, 8, 0.96) 58%, #030303 100%),
    #030303;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 0;
    background:
      linear-gradient(115deg, transparent 0%, rgba(65, 233, 255, 0.1) 30%, transparent 46%),
      linear-gradient(245deg, transparent 4%, rgba(255, 214, 98, 0.08) 40%, transparent 58%),
      linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0, transparent 1px);
    background-size: 100% 100%, 100% 100%, 100% 5px;
    mix-blend-mode: screen;
    opacity: 0.74;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    background:
      linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
      linear-gradient(180deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
    background-size: 88px 88px;
    mask-image: linear-gradient(to bottom, transparent 0%, #000 20%, transparent 82%);
    opacity: 0.24;
    pointer-events: none;
  }

  .aero-scene {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
  }

  .aero-scene::before {
    content: '';
    position: absolute;
    inset: -16%;
    background:
      radial-gradient(circle at var(--pointer-x) var(--pointer-y), rgba(112, 246, 255, 0.34) 0%, rgba(112, 246, 255, 0.14) 12%, transparent 34%),
      radial-gradient(circle at calc(var(--pointer-x) + 9%) calc(var(--pointer-y) + 12%), rgba(255, 214, 107, 0.18) 0%, transparent 28%);
    filter: blur(2px);
    mix-blend-mode: screen;
    opacity: 0.9;
    transition: opacity 0.2s ease;
  }

  .star-field {
    position: absolute;
    inset: -18%;
    background-image:
      radial-gradient(circle, rgba(255, 255, 255, 0.9) 0 1px, transparent 1.6px),
      radial-gradient(circle, rgba(84, 232, 255, 0.72) 0 1px, transparent 1.6px),
      radial-gradient(circle, rgba(255, 214, 98, 0.55) 0 1px, transparent 1.7px);
    background-size: 150px 150px, 230px 230px, 310px 310px;
    opacity: 0.32;
    animation: ${starDrift} 22s linear infinite;
  }

  .star-field-two {
    inset: -12%;
    opacity: 0.18;
    filter: blur(0.5px);
    animation-duration: 34s;
    animation-direction: reverse;
  }

  .cursor-glow {
    position: absolute;
    left: var(--pointer-x);
    top: var(--pointer-y);
    width: 360px;
    height: 360px;
    border-radius: 50%;
    background:
      radial-gradient(circle, rgba(103, 241, 255, 0.28) 0%, rgba(103, 241, 255, 0.12) 28%, transparent 68%),
      conic-gradient(from 120deg, rgba(103, 241, 255, 0), rgba(103, 241, 255, 0.24), rgba(255, 214, 107, 0.18), rgba(103, 241, 255, 0));
    filter: blur(12px);
    opacity: 0.72;
    transform: translate(-50%, -50%);
    transition: left 0.12s ease-out, top 0.12s ease-out, opacity 0.2s ease;
  }

  .cursor-reticle {
    position: absolute;
    left: var(--pointer-x);
    top: var(--pointer-y);
    width: 132px;
    aspect-ratio: 1;
    border: 1px solid rgba(110, 244, 255, 0.28);
    border-radius: 50%;
    box-shadow: 0 0 28px rgba(110, 244, 255, 0.14), inset 0 0 20px rgba(110, 244, 255, 0.08);
    opacity: 0.55;
    transform: translate(-50%, -50%);
    transition: left 0.12s ease-out, top 0.12s ease-out, opacity 0.2s ease;
  }

  .cursor-reticle::before,
  .cursor-reticle::after {
    content: '';
    position: absolute;
    background: rgba(110, 244, 255, 0.32);
  }

  .cursor-reticle::before {
    left: 50%;
    top: -18px;
    bottom: -18px;
    width: 1px;
  }

  .cursor-reticle::after {
    top: 50%;
    left: -18px;
    right: -18px;
    height: 1px;
  }

  .grid-floor {
    position: absolute;
    left: -18%;
    right: -18%;
    bottom: -20%;
    height: 48%;
    background-image:
      linear-gradient(rgba(79, 236, 255, 0.22) 1px, transparent 1px),
      linear-gradient(90deg, rgba(79, 236, 255, 0.18) 1px, transparent 1px);
    background-size: 72px 72px;
    transform: perspective(520px) rotateX(calc(62deg + var(--tilt-y))) rotateZ(var(--tilt-z));
    transform-origin: center bottom;
    animation: ${gridMove} 2.8s linear infinite;
    opacity: 0.54;
    transition: transform 0.16s ease-out;
  }

  .horizon-line {
    position: absolute;
    left: 12%;
    right: 12%;
    bottom: 31%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(78, 238, 255, 0.72), rgba(255, 214, 98, 0.58), transparent);
    box-shadow: 0 0 26px rgba(78, 238, 255, 0.36);
  }

  .radar-ring {
    position: absolute;
    top: 47%;
    left: 50%;
    width: 520px;
    aspect-ratio: 1;
    border: 1px solid rgba(89, 243, 255, 0.22);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    opacity: 0.42;
  }

  .radar-ring::before,
  .radar-ring::after {
    content: '';
    position: absolute;
    inset: 10%;
    border-radius: 50%;
    border: 1px dashed rgba(255, 255, 255, 0.16);
  }

  .radar-ring::after {
    inset: 30%;
    border-color: rgba(255, 214, 98, 0.18);
  }

  .ring-one {
    animation: ${ringSpin} 28s linear infinite, ${ringPulse} 5.5s ease-in-out infinite;
  }

  .ring-two {
    width: 760px;
    border-color: rgba(255, 214, 98, 0.18);
    animation: ${ringSpin} 44s linear infinite reverse;
  }

  .ring-three {
    width: 980px;
    border-color: rgba(255, 255, 255, 0.11);
    animation: ${ringSpin} 62s linear infinite;
  }

  .flight-path {
    position: absolute;
    inset: 14% 8% auto;
    height: 42%;
    border: 0;
    opacity: 0.58;
  }

  .flight-path::before {
    content: '';
    position: absolute;
    inset: 0;
    border-top: 2px solid transparent;
    border-radius: 50%;
    background:
      linear-gradient(90deg, rgba(76, 239, 255, 0.82), rgba(255, 214, 98, 0.76), rgba(255, 255, 255, 0)) border-box;
    mask: linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0);
    mask-composite: exclude;
    clip-path: ellipse(44% 30% at 52% 74%);
    stroke-dasharray: 12 20;
    animation: ${pathFlow} 6s linear infinite;
  }

  .path-two {
    inset: 24% 20% auto;
    height: 34%;
    opacity: 0.34;
    transform: rotate(-8deg);
  }

  .tool-chip {
    position: absolute;
    z-index: 2;
    min-width: 58px;
    padding: 9px 13px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 999px;
    background: rgba(8, 16, 24, 0.54);
    box-shadow: 0 18px 46px rgba(0, 0, 0, 0.32), inset 0 0 0 1px rgba(255, 255, 255, 0.08);
    color: rgba(255, 255, 255, 0.82);
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 0.76rem;
    font-weight: 700;
    letter-spacing: 0;
    text-align: center;
    backdrop-filter: blur(14px);
    animation: ${chipFloat} 4.8s ease-in-out infinite;
  }

  .chip-json {
    top: 22%;
    left: 18%;
    color: #6ef4ff;
  }

  .chip-qr {
    top: 28%;
    right: 18%;
    color: #ffe08a;
    animation-delay: -1.4s;
  }

  .chip-img {
    bottom: 28%;
    left: 15%;
    color: #ff8ee1;
    animation-delay: -2.2s;
  }

  .chip-doc {
    right: 16%;
    bottom: 24%;
    color: #9dffb5;
    animation-delay: -0.8s;
  }

  .content {
    position: relative;
    z-index: 3;
    width: min(900px, calc(100% - 40px));
    text-align: center;
  }

  .label {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 1.35rem;
    padding: 8px 13px;
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.06);
    color: rgba(255, 255, 255, 0.72);
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0;
    text-transform: uppercase;
    backdrop-filter: blur(16px);
    animation: ${riseIn} 0.72s ease-out forwards;
    opacity: 0;
  }

  .label::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: #6ef4ff;
    box-shadow: 0 0 14px rgba(110, 244, 255, 0.9);
  }

  .title {
    margin: 0 0 1.35rem;
    color: #ffffff;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, sans-serif;
    font-size: 5.4rem;
    font-weight: 800;
    letter-spacing: 0;
    line-height: 0.94;
    text-shadow: 0 18px 70px rgba(76, 239, 255, 0.18);
    background:
      linear-gradient(105deg, #ffffff 0%, #ffffff 34%, #67f1ff 45%, #ffd66b 52%, #ffffff 66%, #dfe8ff 100%);
    background-size: 220% 100%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: ${riseIn} 0.78s ease-out 0.12s forwards, ${titleSweep} 4.6s ease-in-out 1.2s infinite alternate;
    opacity: 0;
  }

  .subtitle {
    max-width: 650px;
    margin: 0 auto;
    color: rgba(232, 241, 255, 0.72);
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 1.2rem;
    font-weight: 400;
    line-height: 1.75;
    letter-spacing: 0;
    animation: ${riseIn} 0.78s ease-out 0.24s forwards;
    opacity: 0;
  }

  .button-group {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-top: 3rem;
    animation: ${riseIn} 0.78s ease-out 0.38s forwards;
    opacity: 0;
  }

  .button-primary,
  .button-secondary {
    position: relative;
    min-width: 132px;
    padding: 0.95rem 1.65rem;
    border-radius: 999px;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 0.96rem;
    font-weight: 700;
    letter-spacing: 0;
    cursor: pointer;
    outline: none;
    overflow: hidden;
    transition: transform 0.24s ease, border-color 0.24s ease, box-shadow 0.24s ease, background 0.24s ease;
  }

  .button-primary {
    border: 1px solid rgba(255, 255, 255, 0.76);
    background: #ffffff;
    color: #05070d;
    box-shadow: 0 14px 36px rgba(86, 237, 255, 0.18);
  }

  .button-primary::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(110deg, transparent 22%, rgba(110, 244, 255, 0.52), transparent 52%);
    transform: translateX(-110%);
    transition: transform 0.55s ease;
  }

  .button-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 18px 50px rgba(86, 237, 255, 0.26);
  }

  .button-primary:hover::after {
    transform: translateX(110%);
  }

  .button-secondary {
    border: 1px solid rgba(255, 255, 255, 0.22);
    background: rgba(255, 255, 255, 0.06);
    color: #ffffff;
    backdrop-filter: blur(16px);
  }

  .button-secondary:hover {
    transform: translateY(-3px);
    border-color: rgba(255, 214, 107, 0.65);
    background: rgba(255, 214, 107, 0.1);
    box-shadow: 0 16px 38px rgba(255, 214, 107, 0.16);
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
    z-index: 3;
    text-align: center;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, sans-serif;
    font-size: 0.75rem;
  }

  .icp-footer a {
    color: rgba(255, 255, 255, 0.42);
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .icp-footer a:hover {
    color: rgba(255, 255, 255, 0.74);
  }

  @media (max-width: 900px) {
    .title {
      font-size: 4.2rem;
    }

    .subtitle {
      font-size: 1.08rem;
    }

    .tool-chip {
      opacity: 0.62;
    }
  }

  @media (max-width: 640px) {
    justify-content: center;

    .content {
      width: min(100% - 32px, 520px);
    }

    .title {
      font-size: 3.25rem;
      line-height: 1;
    }

    .subtitle {
      font-size: 1rem;
      line-height: 1.65;
    }

    .button-group {
      flex-direction: column;
      align-items: stretch;
      margin-top: 2.2rem;
    }

    .button-primary,
    .button-secondary {
      width: 100%;
    }

    .tool-chip {
      display: none;
    }

    .cursor-glow {
      width: 260px;
      height: 260px;
    }

    .cursor-reticle {
      display: none;
    }

    .radar-ring {
      width: 460px;
    }

    .ring-two,
    .ring-three {
      display: none;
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
