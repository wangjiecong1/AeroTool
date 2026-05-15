import type { DimensionScores, TravelResultType } from './config';
import type { TravelQuestionAnswers } from './questions';

export const travelPersonalityStorageKey = 'travel-personality:last-result';

export interface TravelPersonalityStoredResult {
  id: string;
  createdAt: string;
  answers: TravelQuestionAnswers;
  scores: DimensionScores;
  resultTypeId: string;
  resultTitle: string;
}

export function saveTravelPersonalityResult(
  answers: TravelQuestionAnswers,
  scores: DimensionScores,
  resultType: TravelResultType,
) {
  if (typeof window === 'undefined') return;

  const record: TravelPersonalityStoredResult = {
    id: window.crypto?.randomUUID?.() || `${Date.now()}`,
    createdAt: new Date().toISOString(),
    answers,
    scores,
    resultTypeId: resultType.id,
    resultTitle: resultType.title,
  };

  window.localStorage.setItem(travelPersonalityStorageKey, JSON.stringify(record));
}
