import { type DimensionId, type DimensionScores, scoreRange, travelDimensions } from './config';
import { clampDimensionScore } from './scoring';

export interface TravelQuestion {
  id: string;
  dimensionId: DimensionId;
  prompt: string;
}

export type TravelQuestionAnswers = Record<string, number>;

export const answerScale = [
  { value: -20, label: '更像前者' },
  { value: -10, label: '有点像前者' },
  { value: 0, label: '都可以' },
  { value: 10, label: '有点像后者' },
  { value: 20, label: '更像后者' },
];

export const travelQuestions: TravelQuestion[] = [
  {
    id: 'pace-1',
    dimensionId: 'pace',
    prompt: '旅行第一天，你更想把几个重点都跑完，还是少安排一点留余地？',
  },
  {
    id: 'pace-2',
    dimensionId: 'pace',
    prompt: '面对很想去的地方，你更愿意压缩休息多走几个，还是删掉一些保持舒服？',
  },
  {
    id: 'pace-3',
    dimensionId: 'pace',
    prompt: '只有两天假期，你更倾向排满行程，还是只选几个点慢慢体验？',
  },
  {
    id: 'interest-1',
    dimensionId: 'interest',
    prompt: '选目的地时，你更容易被山海森林吸引，还是老街展馆和城市生活？',
  },
  {
    id: 'interest-2',
    dimensionId: 'interest',
    prompt: '空出半天，你更想去自然景观，还是逛街区、展馆或书店？',
  },
  {
    id: 'interest-3',
    dimensionId: 'interest',
    prompt: '旅行回来最想聊的，是风景和天气，还是城市里的故事？',
  },
  {
    id: 'planning-1',
    dimensionId: 'planning',
    prompt: '出发前，你更愿意只定大方向，还是把路线和时间提前排好？',
  },
  {
    id: 'planning-2',
    dimensionId: 'planning',
    prompt: '遇到临时变化时，你更享受现场决定，还是更想按原计划推进？',
  },
  {
    id: 'planning-3',
    dimensionId: 'planning',
    prompt: '每天出门前，你更喜欢看心情走，还是先确认路线、预约和交通？',
  },
  {
    id: 'stamina-1',
    dimensionId: 'stamina',
    prompt: '需要早起、换乘或爬坡时，你更想轻松一点，还是累点也行？',
  },
  {
    id: 'stamina-2',
    dimensionId: 'stamina',
    prompt: '连续步行很多小时，你会主动降强度，还是觉得可以接受？',
  },
  {
    id: 'stamina-3',
    dimensionId: 'stamina',
    prompt: '为了稀缺景色多耗体力，你更想保留体力，还是愿意冲一下？',
  },
  {
    id: 'comfort-1',
    dimensionId: 'comfort',
    prompt: '住宿和交通不太舒服时，你更在意舒适，还是能适应就行？',
  },
  {
    id: 'comfort-2',
    dimensionId: 'comfort',
    prompt: '遇到下雨、排队或临时折腾，你更想减少麻烦，还是能扛就行？',
  },
  {
    id: 'comfort-3',
    dimensionId: 'comfort',
    prompt: '选酒店时，你更看重住得舒服，还是位置合适能将就？',
  },
  {
    id: 'outdoor-1',
    dimensionId: 'outdoor',
    prompt: '周末旅行，你更想近处休息，还是去远点探索？',
  },
  {
    id: 'outdoor-2',
    dimensionId: 'outdoor',
    prompt: '休息日突然有空，你更想待着回血，还是出门看看？',
  },
  {
    id: 'outdoor-3',
    dimensionId: 'outdoor',
    prompt: '到陌生地方，你更偏短半径活动，还是扩大探索范围？',
  },
  {
    id: 'food-1',
    dimensionId: 'food',
    prompt: '吃饭安排上，你更倾向顺路解决，还是专门为一家店绕路？',
  },
  {
    id: 'food-2',
    dimensionId: 'food',
    prompt: '做攻略时，美食更像补充，还是会直接决定路线？',
  },
  {
    id: 'photo-1',
    dimensionId: 'photo',
    prompt: '看到好看的地方，你更倾向随手拍两张，还是认真找角度出片？',
  },
  {
    id: 'photo-2',
    dimensionId: 'photo',
    prompt: '安排路线时，你会减少拍照停留，还是愿意为了光线和构图调整时间？',
  },
  {
    id: 'social-1',
    dimensionId: 'social',
    prompt: '旅途中，你更享受安静自己人，还是认识新朋友和热闹场景？',
  },
  {
    id: 'social-2',
    dimensionId: 'social',
    prompt: '晚上安排上，你更想安静收尾，还是去夜市、演出或酒吧凑热闹？',
  },
  {
    id: 'budget-1',
    dimensionId: 'budget',
    prompt: '花钱时，你更倾向能省就省，还是为好体验多花一点？',
  },
  {
    id: 'budget-2',
    dimensionId: 'budget',
    prompt: '同样的目的地，你会优先低成本方案，还是升级住宿和体验？',
  },
];

export function scoreTravelQuestionAnswers(answers: TravelQuestionAnswers): DimensionScores {
  const totals = new Map<DimensionId, { sum: number; max: number }>();

  travelQuestions.forEach((question) => {
    const answer = answers[question.id];

    if (answer === undefined) return;

    const current = totals.get(question.dimensionId) || { sum: 0, max: 0 };
    current.sum += answer;
    current.max += 20;
    totals.set(question.dimensionId, current);
  });

  return travelDimensions.reduce((scores, dimension) => {
    const total = totals.get(dimension.id);
    scores[dimension.id] = total
      ? clampDimensionScore((total.sum / total.max) * scoreRange.max)
      : scoreRange.center;
    return scores;
  }, {} as DimensionScores);
}
