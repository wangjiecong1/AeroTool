import {
  type DimensionId,
  type DimensionScores,
  type TravelDimension,
  type TravelResultType,
  scoreRange,
  travelDimensions,
  travelResultTypes,
} from './config';

export type AnswerScoreDelta = Partial<Record<DimensionId, number>>;

export interface MatchResult {
  type: TravelResultType;
  distance: number;
  confidence: number;
}

export interface DimensionScoreRow {
  dimension: TravelDimension;
  value: number;
  sideLabel: string;
  intensity: number;
  markerPosition: number;
  fillStart: number;
  fillWidth: number;
}

export function clampDimensionScore(value: number) {
  return Math.max(scoreRange.min, Math.min(scoreRange.max, Math.round(value)));
}

export function createNeutralScores(): DimensionScores {
  return travelDimensions.reduce((scores, dimension) => {
    scores[dimension.id] = scoreRange.center;
    return scores;
  }, {} as DimensionScores);
}

export function scoreAnswers(answerDeltas: AnswerScoreDelta[]): DimensionScores {
  const scores = createNeutralScores();

  answerDeltas.forEach((answer) => {
    Object.entries(answer).forEach(([dimensionId, delta]) => {
      const id = dimensionId as DimensionId;
      scores[id] = clampDimensionScore((scores[id] ?? scoreRange.center) + Number(delta));
    });
  });

  return scores;
}

export function matchTravelType(
  scores: DimensionScores,
  resultTypes: TravelResultType[] = travelResultTypes,
  dimensions: TravelDimension[] = travelDimensions,
): MatchResult {
  const dimensionById = new Map(dimensions.map((dimension) => [dimension.id, dimension]));
  const matches = resultTypes
    .map((type) => {
      const signatureEntries = Object.entries(type.signature) as [DimensionId, number][];
      const weightedDistance = signatureEntries.reduce((total, [dimensionId, target]) => {
        const dimension = dimensionById.get(dimensionId);
        const score = scores[dimensionId] ?? scoreRange.center;
        const weight = dimension?.weight ?? 1;
        return total + Math.abs(score - target) * weight;
      }, 0);

      return {
        type,
        distance: weightedDistance,
      };
    })
    .sort((a, b) => a.distance - b.distance);

  const best = matches[0];
  const runnerUp = matches[1];
  const confidence = runnerUp
    ? Math.max(0, Math.min(100, Math.round(((runnerUp.distance - best.distance) / runnerUp.distance) * 100)))
    : 100;

  return {
    type: best.type,
    distance: best.distance,
    confidence,
  };
}

export function getDimensionScoreRows(
  scores: DimensionScores,
  dimensions: TravelDimension[] = travelDimensions,
): DimensionScoreRow[] {
  return dimensions.filter((dimension) => scores[dimension.id] !== undefined).map((dimension) => {
    const value = clampDimensionScore(scores[dimension.id] ?? scoreRange.center);
    const intensity = Math.abs(value);
    const markerPosition = 50 + value;
    const fillStart = value < 0 ? markerPosition : 50;
    const fillWidth = intensity;

    return {
      dimension,
      value,
      sideLabel: value < 0 ? dimension.leftLabel : value > 0 ? dimension.rightLabel : '中间',
      intensity,
      markerPosition,
      fillStart,
      fillWidth,
    };
  });
}
