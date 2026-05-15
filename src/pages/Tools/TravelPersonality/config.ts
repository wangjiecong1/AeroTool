import type { TravelVisual } from './illustrations';

export type DimensionId =
  | 'pace'
  | 'interest'
  | 'planning'
  | 'stamina'
  | 'comfort'
  | 'food'
  | 'photo'
  | 'social'
  | 'budget'
  | 'outdoor';

export type DimensionScores = Partial<Record<DimensionId, number>>;

export interface TravelDimension {
  id: DimensionId;
  name: string;
  leftLabel: string;
  rightLabel: string;
  leftExtreme: string;
  rightExtreme: string;
  weight: number;
}

export interface TravelResultType {
  id: string;
  title: string;
  formula: string;
  preference: string;
  summary: string;
  teamRole: string;
  image?: string;
  visual: TravelVisual;
  signature: DimensionScores;
  explanations: {
    bestPlan: string;
    matchWith: string;
    caution: string;
  };
}

export const scoreRange = {
  min: -50,
  center: 0,
  max: 50,
};

export const travelDimensions: TravelDimension[] = [
  {
    id: 'pace',
    name: '行程',
    leftLabel: '紧凑',
    rightLabel: '松弛',
    leftExtreme: '非常紧凑',
    rightExtreme: '非常松弛',
    weight: 1.25,
  },
  {
    id: 'interest',
    name: '兴趣',
    leftLabel: '自然',
    rightLabel: '人文',
    leftExtreme: '自然优先',
    rightExtreme: '人文优先',
    weight: 1.1,
  },
  {
    id: 'planning',
    name: '安排',
    leftLabel: '随意',
    rightLabel: '规划',
    leftExtreme: '完全随意',
    rightExtreme: '强规划',
    weight: 1,
  },
  {
    id: 'stamina',
    name: '体力',
    leftLabel: '轻松',
    rightLabel: '高强度',
    leftExtreme: '轻松优先',
    rightExtreme: '高强度',
    weight: 0.9,
  },
  {
    id: 'comfort',
    name: '环境',
    leftLabel: '舒适',
    rightLabel: '吃苦',
    leftExtreme: '舒适优先',
    rightExtreme: '吃苦也行',
    weight: 0.85,
  },
  {
    id: 'food',
    name: '吃喝',
    leftLabel: '顺路',
    rightLabel: '专程',
    leftExtreme: '顺路吃点',
    rightExtreme: '专程去吃',
    weight: 0.85,
  },
  {
    id: 'photo',
    name: '拍照',
    leftLabel: '记录',
    rightLabel: '出片',
    leftExtreme: '随手记录',
    rightExtreme: '认真出片',
    weight: 0.75,
  },
  {
    id: 'social',
    name: '社交',
    leftLabel: '独处',
    rightLabel: '热闹',
    leftExtreme: '安静独处',
    rightExtreme: '热闹社交',
    weight: 0.85,
  },
  {
    id: 'budget',
    name: '花费',
    leftLabel: '省钱',
    rightLabel: '享受',
    leftExtreme: '能省则省',
    rightExtreme: '享受优先',
    weight: 0.75,
  },
  {
    id: 'outdoor',
    name: '出门',
    leftLabel: '宅旅',
    rightLabel: '探索',
    leftExtreme: '宅旅倾向',
    rightExtreme: '探索倾向',
    weight: 0.9,
  },
];

export const travelResultTypes: TravelResultType[] = [
  {
    id: 'forest-island',
    title: '森屿漫游家',
    formula: '慢游 + 自然 + 随缘',
    preference: '喜欢山海、发呆、低密度',
    summary: '你更适合把旅行过成一段长呼吸。比起赶景点，你更在意风、树影、海岸线和可以什么都不做的下午。',
    teamRole: '松弛锚点',
    image: '/assets/travel-personality/forest-island.png',
    visual: {
      dimension: '自然慢游',
      primary: '#3f8f69',
      secondary: '#9fca8c',
      accent: '#4f8fc8',
      deep: '#2f3b3a',
      soft: '#e5f3df',
      skin: '#f1c6a6',
      hair: '#3f454b',
      prop: 'leaf',
      stance: 'calm',
    },
    signature: {
      pace: 36,
      interest: -44,
      planning: -30,
      comfort: -26,
    },
    explanations: {
      bestPlan: '低密度自然目的地，上午轻徒步，下午咖啡或海边发呆，晚上留足自由时间。',
      matchWith: '风味猎人、光影捕手、街巷收藏家',
      caution: '慎重加入特种兵式行程，连续早起和长距离换乘会快速消耗体验感。',
    },
  },
  {
    id: 'street-collector',
    title: '街巷收藏家',
    formula: '慢游 + 人文 + 规划',
    preference: '喜欢城市、展馆、街区',
    summary: '你擅长在一座城市里慢慢读出层次。老街、展馆、书店、咖啡馆和当地生活，是你最容易沉浸的地方。',
    teamRole: '城市策展人',
    image: '/assets/travel-personality/street-collector.png',
    visual: {
      dimension: '人文慢游',
      primary: '#5d83b3',
      secondary: '#b7d0c3',
      accent: '#d5a552',
      deep: '#344255',
      soft: '#e7eff8',
      skin: '#efc2a2',
      hair: '#3c3f45',
      prop: 'map',
      stance: 'point',
    },
    signature: {
      pace: 24,
      interest: 40,
      planning: 24,
      photo: 22,
    },
    explanations: {
      bestPlan: '选择步行友好的城市，把展馆、街区和餐厅串成半日路线，中间保留停留和闲逛。',
      matchWith: '城市建筑家、风味猎人、森屿漫游家',
      caution: '不适合过多临时改动，路线被频繁打断时会影响沉浸感。',
    },
  },
  {
    id: 'wild-explorer',
    title: '旷野探险家',
    formula: '打卡 + 自然 + 冒险',
    preference: '喜欢行程满、风景强刺激',
    summary: '你愿意为了壮阔风景付出体力和时间。日出、峡谷、雪山、草原和长线移动，会让你觉得旅行真正发生了。',
    teamRole: '探索先锋',
    visual: {
      dimension: '自然冒险',
      primary: '#c98922',
      secondary: '#648c4c',
      accent: '#e5bd4e',
      deep: '#443b2f',
      soft: '#f3ecd7',
      skin: '#f0c29e',
      hair: '#4b4741',
      prop: 'compass',
      stance: 'stride',
    },
    signature: {
      pace: -42,
      interest: -42,
      stamina: 42,
      outdoor: 44,
    },
    explanations: {
      bestPlan: '自然景观强度高的目的地，安排核心大景点和一到两个挑战项目，但要预留恢复窗口。',
      matchWith: '行程军师、光影捕手、热闹领航员',
      caution: '容易低估队友体力，组队时需要确认睡眠、海拔、徒步和换乘承受度。',
    },
  },
  {
    id: 'urban-architect',
    title: '城市建筑家',
    formula: '打卡 + 人文 + 规划',
    preference: '喜欢地标、建筑、博物馆',
    summary: '你喜欢用清晰路线理解城市。地标、建筑、博物馆和历史现场越密集，你越能获得完成感。',
    teamRole: '路线总控',
    visual: {
      dimension: '人文规划',
      primary: '#6677bd',
      secondary: '#69a7aa',
      accent: '#c9a35b',
      deep: '#34354d',
      soft: '#e8ebf8',
      skin: '#edbfa2',
      hair: '#373942',
      prop: 'building',
      stance: 'point',
    },
    signature: {
      pace: -30,
      interest: 42,
      planning: 44,
      stamina: 20,
    },
    explanations: {
      bestPlan: '城市高密度路线，提前预约核心场馆，用区域聚合减少折返，把地标和餐饮顺路串联。',
      matchWith: '街巷收藏家、行程军师、光影捕手',
      caution: '容易把旅行排成项目计划，需要给队友留出慢下来和临时停留的空间。',
    },
  },
  {
    id: 'flavor-hunter',
    title: '风味猎人',
    formula: '美食高权重 + 低景点欲',
    preference: '为吃而旅行',
    summary: '你的旅行地图由餐厅、小吃、咖啡、夜市和当地风味组成。景点可以少一点，但每一餐最好有来头。',
    teamRole: '餐饮雷达',
    visual: {
      dimension: '风味优先',
      primary: '#d96b46',
      secondary: '#f1b05d',
      accent: '#7fb069',
      deep: '#4b352e',
      soft: '#faeadf',
      skin: '#efc09d',
      hair: '#493b38',
      prop: 'bowl',
      stance: 'wave',
    },
    signature: {
      pace: 6,
      food: 48,
      social: 12,
      planning: 6,
    },
    explanations: {
      bestPlan: '围绕餐饮做路线，景点作为饭前饭后的轻量补充，重点保证预约、排队和消化时间。',
      matchWith: '森屿漫游家、街巷收藏家、热闹领航员',
      caution: '和极致打卡型队友同行时，容易在吃饭时间和路线效率上产生拉扯。',
    },
  },
  {
    id: 'light-catcher',
    title: '光影捕手',
    formula: '拍照高权重 + 氛围敏感',
    preference: '喜欢出片路线和美学场景',
    summary: '你对光线、构图和氛围很敏感。旅行的高光时刻，往往来自一段好看的街景、一片云或一扇窗。',
    teamRole: '视觉导演',
    visual: {
      dimension: '审美拍照',
      primary: '#8371c5',
      secondary: '#83b7cf',
      accent: '#efc15a',
      deep: '#3b3653',
      soft: '#eee9f8',
      skin: '#f0c5a4',
      hair: '#44414c',
      prop: 'camera',
      stance: 'calm',
    },
    signature: {
      pace: 8,
      interest: 12,
      photo: 48,
      outdoor: 18,
    },
    explanations: {
      bestPlan: '围绕日出、日落、街区质感和建筑线条排路线，减少正午暴晒和无效赶路。',
      matchWith: '街巷收藏家、森屿漫游家、城市建筑家',
      caution: '拍摄节奏可能拖慢团队，需要提前约定哪些点适合停留，哪些点快速通过。',
    },
  },
  {
    id: 'cloud-nomad',
    title: '云端宅旅人',
    formula: '低体力 + 高舒适 + 低外出欲',
    preference: '不想折腾，喜欢舒服待着',
    summary: '你不是不爱旅行，你只是不爱被旅行折腾。好酒店、轻移动、低噪音和稳定补给，能显著提高你的幸福感。',
    teamRole: '舒适度监察员',
    visual: {
      dimension: '舒适宅旅',
      primary: '#7ab5d0',
      secondary: '#d6b681',
      accent: '#93a7d8',
      deep: '#354653',
      soft: '#e6f3f7',
      skin: '#efc1a0',
      hair: '#4a4650',
      prop: 'cloud',
      stance: 'calm',
    },
    signature: {
      pace: 44,
      stamina: -46,
      comfort: -48,
      social: -34,
      outdoor: -34,
    },
    explanations: {
      bestPlan: '选择住宿体验强的目的地，安排短半径活动，把交通、休息和餐饮便利度放在第一位。',
      matchWith: '度假鉴赏家、风味猎人、森屿漫游家',
      caution: '慎重加入高强度跨城、早起和排队路线，否则很容易从旅行切换成忍耐。',
    },
  },
  {
    id: 'buzz-leader',
    title: '热闹领航员',
    formula: '高社交 + 高随机',
    preference: '喜欢认识人、夜市、临时改变计划',
    summary: '你会把旅行变成一场不断发生的小事件。夜市、酒吧、当地朋友和临时起意，是你的快乐燃料。',
    teamRole: '气氛担当',
    visual: {
      dimension: '社交随机',
      primary: '#df6685',
      secondary: '#f0a33e',
      accent: '#62a8a8',
      deep: '#4a3542',
      soft: '#fae6ec',
      skin: '#f1c09f',
      hair: '#443d45',
      prop: 'lantern',
      stance: 'wave',
    },
    signature: {
      planning: -38,
      food: 24,
      social: 46,
      outdoor: 34,
    },
    explanations: {
      bestPlan: '白天保留核心路线，晚上安排开放式社交和夜生活，给临时发现留出弹性。',
      matchWith: '风味猎人、旷野探险家、岔路冒险家',
      caution: '随机性太高时会让规划型队友焦虑，需要明确哪些安排不能动。',
    },
  },
  {
    id: 'resort-curator',
    title: '度假鉴赏家',
    formula: '高预算 + 高舒适',
    preference: '酒店、餐厅、体验优先',
    summary: '你追求的是被好好照顾的旅行。酒店质感、餐厅体验、服务细节和空间氛围，比景点数量更重要。',
    teamRole: '体验升级官',
    visual: {
      dimension: '舒适溢价',
      primary: '#3fa7a0',
      secondary: '#d7b560',
      accent: '#7aa0c9',
      deep: '#2f4545',
      soft: '#e2f3ef',
      skin: '#efc3a2',
      hair: '#3f4146',
      prop: 'resort',
      stance: 'calm',
    },
    signature: {
      pace: 28,
      stamina: -30,
      comfort: -46,
      food: 20,
      budget: 48,
    },
    explanations: {
      bestPlan: '精品酒店或度假区为中心，少换住处，把预算集中在住宿、餐厅和一两个高质量体验。',
      matchWith: '云端宅旅人、风味猎人、光影捕手',
      caution: '和极致性价比队友同行前，需要先对预算上限和消费优先级达成共识。',
    },
  },
  {
    id: 'route-strategist',
    title: '行程军师',
    formula: '极致性价比 + 强规划',
    preference: '会算路线、预算、门票时间',
    summary: '你是团队里最容易把混乱变成表格的人。预算、路线、预约、交通和时间窗口，都会被你整理得很清楚。',
    teamRole: '计划中枢',
    visual: {
      dimension: '规划效率',
      primary: '#4f72b7',
      secondary: '#90a8d2',
      accent: '#d6a64b',
      deep: '#333f58',
      soft: '#e6edf8',
      skin: '#efc09e',
      hair: '#3a3d45',
      prop: 'route',
      stance: 'point',
    },
    signature: {
      pace: -34,
      planning: 50,
      budget: -48,
      stamina: 12,
    },
    explanations: {
      bestPlan: '提前制定主线方案和备用方案，把预算、交通和预约节点透明化，让队友只需要做选择题。',
      matchWith: '旷野探险家、城市建筑家、云端宅旅人',
      caution: '不要独自承担全部决策，过度负责会让你变成旅行项目经理。',
    },
  },
  {
    id: 'side-road',
    title: '岔路冒险家',
    formula: '低规划 + 高好奇',
    preference: '跟着感觉探索',
    summary: '你喜欢旅行里那些没写在攻略上的部分。拐进一条小路、临时下车、被一家店吸引，都会让你兴奋。',
    teamRole: '灵感触发器',
    visual: {
      dimension: '好奇冒险',
      primary: '#bd8e24',
      secondary: '#73a66a',
      accent: '#dfb64c',
      deep: '#433b2c',
      soft: '#f3ecd6',
      skin: '#f0c29f',
      hair: '#4a443d',
      prop: 'signpost',
      stance: 'stride',
    },
    signature: {
      pace: -8,
      planning: -46,
      social: 22,
      outdoor: 46,
    },
    explanations: {
      bestPlan: '只锁定住宿和少量核心点，其余按区域游走，给探索、迷路和临时发现留空间。',
      matchWith: '热闹领航员、森屿漫游家、光影捕手',
      caution: '和强规划队友同行时，需要把随机探索限制在可控时间段里。',
    },
  },
  {
    id: 'sofa-traveler',
    title: '沙发旅行家',
    formula: '家里蹲倾向明显',
    preference: '对出门兴趣低，更爱远程体验',
    summary: '你对旅行的想象力可能比出门欲更强。纪录片、地图、攻略、酒店窗景和短半径散步，会比奔波更适合你。',
    teamRole: '远程参谋',
    visual: {
      dimension: '居家想象',
      primary: '#8982bd',
      secondary: '#c8a77d',
      accent: '#74a7c9',
      deep: '#3d3a4e',
      soft: '#eeebf7',
      skin: '#efc2a0',
      hair: '#45414b',
      prop: 'sofa',
      stance: 'calm',
    },
    signature: {
      pace: 46,
      stamina: -48,
      comfort: -40,
      social: -44,
      outdoor: -50,
    },
    explanations: {
      bestPlan: '优先选择短途、低风险、强住宿体验的目的地，也可以设计半日出门半日休息的轻旅行。',
      matchWith: '云端宅旅人、度假鉴赏家、行程军师',
      caution: '不要被团队热情裹挟出发，先确认你是真的想去，而不是只是不想扫兴。',
    },
  },
];
