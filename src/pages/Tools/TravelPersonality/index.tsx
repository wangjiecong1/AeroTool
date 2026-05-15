import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Button, Chip, LinearProgress, Stack, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { travelDimensions, travelResultTypes } from './config';
import { TravelIllustration } from './illustrations';
import { answerScale, scoreTravelQuestionAnswers, travelQuestions, type TravelQuestionAnswers } from './questions';
import { getDimensionScoreRows, matchTravelType } from './scoring';
import { saveTravelPersonalityResult } from './storage';
import { StyledTravelPersonality } from './styles';

function getToneVariable(value: number | null | undefined) {
  if (value === undefined || value === null || value === 0) return 'var(--axis-neutral)';
  return value < 0 ? 'var(--axis-left)' : 'var(--axis-right)';
}

export default function TravelPersonality() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<TravelQuestionAnswers>({});
  const [hasResult, setHasResult] = useState(false);
  const [hoverAnswer, setHoverAnswer] = useState<number | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const advanceTimer = useRef<number | null>(null);

  const currentQuestion = travelQuestions[currentIndex];
  const currentDimension = travelDimensions.find((dimension) => dimension.id === currentQuestion.dimensionId) || travelDimensions[0];
  const currentAnswer = answers[currentQuestion.id];
  const answeredCount = Object.keys(answers).length;
  const progress = (currentIndex / travelQuestions.length) * 100;
  const resultScores = useMemo(() => scoreTravelQuestionAnswers(answers), [answers]);
  const match = useMemo(() => matchTravelType(resultScores), [resultScores]);
  const activeType = hasResult ? match.type : travelResultTypes[0];
  const scoreRows = useMemo(() => getDimensionScoreRows(resultScores), [resultScores]);
  const imageSrc = activeType.image ? `${process.env.PUBLIC_URL}${activeType.image}` : '';
  const isLastQuestion = currentIndex === travelQuestions.length - 1;
  const questionTone = getToneVariable(hoverAnswer ?? currentAnswer);
  const themeStyle = {
    '--type-primary': activeType.visual.primary,
    '--type-secondary': activeType.visual.secondary,
    '--type-accent': activeType.visual.accent,
    '--type-deep': activeType.visual.deep,
    '--type-soft': activeType.visual.soft,
    '--axis-left': activeType.visual.primary,
    '--axis-right': activeType.visual.accent,
    '--axis-neutral': '#8b949e',
    '--question-focus': questionTone,
  } as CSSProperties;

  useEffect(() => {
    setHoverAnswer(null);
    setIsExiting(false);
  }, [currentIndex]);

  useEffect(() => () => {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
    }
  }, []);

  useEffect(() => {
    if (!hasResult) return;
    saveTravelPersonalityResult(answers, resultScores, match.type);
  }, [answers, hasResult, match.type, resultScores]);

  const finishOrAdvance = () => {
    if (isLastQuestion) {
      setHasResult(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentIndex((index) => index + 1);
  };

  const handleAnswerChange = (_: unknown, nextValue: number | null) => {
    if (nextValue === null) return;
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
    }

    setIsExiting(true);
    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: nextValue,
    }));
    setHoverAnswer(nextValue);

    advanceTimer.current = window.setTimeout(() => {
      advanceTimer.current = null;
      finishOrAdvance();
    }, 260);
  };

  const handleSkip = () => {
    if (advanceTimer.current !== null) {
      window.clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
    setHoverAnswer(0);
    setIsExiting(true);
    advanceTimer.current = window.setTimeout(() => {
      advanceTimer.current = null;
      finishOrAdvance();
    }, 240);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setHasResult(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!hasResult) {
    return (
      <StyledTravelPersonality style={themeStyle}>
        <Box className="quiz-shell">
          <Stack className="quiz-topline" direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Chip label={`第 ${currentIndex + 1} / ${travelQuestions.length} 题`} className="quiz-chip" />
            <Chip label={`${answeredCount} 题已答`} variant="outlined" className="quiz-chip muted" />
          </Stack>

          <LinearProgress className="quiz-progress" variant="determinate" value={progress} />

          <Box className="question-deck">
            <Box key={currentQuestion.id} className={isExiting ? 'question-panel is-exiting' : 'question-panel'}>
              <Chip label={currentDimension.name} className="dimension-chip" />
              <Typography component="h2" className="question-title">
                {currentQuestion.prompt}
              </Typography>

              <Box className="axis-strip">
                <span>{currentDimension.leftLabel}</span>
                <i />
                <span>{currentDimension.rightLabel}</span>
              </Box>

              <ToggleButtonGroup
                exclusive
                fullWidth
                value={currentAnswer ?? null}
                onChange={handleAnswerChange}
                className="answer-group"
                aria-label={`${currentDimension.name}倾向选择`}
              >
                {answerScale.map((option) => (
                  <ToggleButton
                    key={option.value}
                    value={option.value}
                    className="answer-option"
                    disabled={isExiting}
                    style={{ '--option-color': getToneVariable(option.value) } as CSSProperties}
                    onMouseEnter={() => !isExiting && setHoverAnswer(option.value)}
                    onMouseLeave={() => !isExiting && setHoverAnswer(null)}
                    onFocus={() => !isExiting && setHoverAnswer(option.value)}
                    onBlur={() => !isExiting && setHoverAnswer(null)}
                  >
                    {option.label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>

              <Stack className="quiz-actions" direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
                <Button variant="outlined" onClick={handleSkip} disabled={isExiting}>
                  {isLastQuestion ? '跳过并看结果' : '跳过'}
                </Button>
              </Stack>
            </Box>
          </Box>
        </Box>
      </StyledTravelPersonality>
    );
  }

  return (
    <StyledTravelPersonality style={themeStyle}>
      <Stack className="result-actions" direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        <Chip label={`${travelQuestions.length} 题已完成`} className="quiz-chip" />
        <Button variant="outlined" onClick={handleRestart}>
          重新测试
        </Button>
      </Stack>

      <section className="result-panel">
        <div className="result-main">
          <span className="eyebrow">最终结算</span>
          <h2>{activeType.title}</h2>
          <p className="formula">{activeType.formula}</p>
          <p className="summary">{activeType.summary}</p>
          <div className="tags">
            <span>{activeType.preference}</span>
            <span>匹配置信度：{match.confidence}%</span>
            <span>组队定位：{activeType.teamRole}</span>
          </div>
        </div>

        <div className={activeType.image ? 'visual-stage has-image' : 'visual-stage'}>
          <span className="visual-label">{activeType.visual.dimension}</span>
          {activeType.image ? (
            <img className="result-image" src={imageSrc} alt={`${activeType.title}介绍图`} />
          ) : (
            <TravelIllustration title={activeType.title} visual={activeType.visual} />
          )}
        </div>

        <div className="score-board">
          {scoreRows.map((row) => (
            <div className="score-row" key={row.dimension.id}>
              <div className="score-meta">
                <span>{row.dimension.name}</span>
                <strong>
                  {row.sideLabel} {row.intensity}
                </strong>
              </div>
              <div className="score-poles" aria-hidden="true">
                <span>{row.dimension.leftLabel}</span>
                <span>{row.dimension.rightLabel}</span>
              </div>
              <div className="score-track">
                <span
                  className="score-fill"
                  style={
                    {
                      '--score-start': `${row.fillStart}%`,
                      '--score-width': `${row.fillWidth}%`,
                    } as CSSProperties
                  }
                />
                <i className="score-center" />
                <i className="score-marker" style={{ left: `${row.markerPosition}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="insight-grid">
        <section className="insight-block">
          <span>最佳方案</span>
          <p>{activeType.explanations.bestPlan}</p>
        </section>
        <section className="insight-block">
          <span>适合队友</span>
          <p>{activeType.explanations.matchWith}</p>
        </section>
        <section className="insight-block">
          <span>组队提醒</span>
          <p>{activeType.explanations.caution}</p>
        </section>
      </div>
    </StyledTravelPersonality>
  );
}
