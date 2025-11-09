export type Dichotomy = 'IO' | 'ST' | 'PA' | 'ER';

export interface TctiQuestion {
  id: number;
  dichotomy: Dichotomy;
  question: string;
  labelMin: string;
  labelMax: string;
}

export const TCTI_QUESTIONS: TctiQuestion[] = [
  // INDOOR / OUTDOOR
  {
    id: 1,
    dichotomy: 'IO',
    question: '여행 첫날, 비가 예보되어 있습니다.\n당신의 계획은?',
    labelMin:
      '미리 알아둔 박물관, 미술관, 혹은 \n멋진 카페를 방문할 생각에 오히려 설렌다.', // I (실내)
    labelMax:
      '비가 그치길 기다렸다가, \n어떻게든 야외 활동을 할 방법을 찾아본다.', // O (실외)
  },
  {
    id: 2,
    dichotomy: 'IO',
    question: "이번 여행의 '메인 활동'으로 \n하나만 골라야 한다면?",
    labelMin:
      '도시의 랜드마크가 한눈에 보이는 \n전망 좋은 레스토랑에서 즐기는 미식 코스.', // I
    labelMax: '도시 근교 국립공원에서 \n상쾌한 공기를 마시며 즐기는 하이킹.', // O
  },
  {
    id: 3,
    dichotomy: 'IO',
    question:
      '여행 중 자유시간이 주어졌습니다. \n당신의 발걸음은 어디로 향하나요?',
    labelMin:
      '현지 감성이 물씬 풍기는 아기자기한 소품샵과 \n서점이 모여있는 실내 쇼핑 아케이드.', // I
    labelMax: '활기 넘치는 현지인들의 삶을 엿볼 수 있는 \n야외 재래시장.', // O
  },
  // SOLO / TOGETHER
  {
    id: 4,
    dichotomy: 'ST',
    question: '여행을 함께 떠날 \n동반자를 정해야 합니다.',
    labelMin:
      '이번만큼은 온전히 나에게 집중하고 싶다. \n혼자 떠나는 여행을 택하겠다.', // S (혼자)
    labelMax: '이 기쁨을 나눌 소중한 사람과 함께 떠나겠다.\n', // T (함께)
  },
  {
    id: 5,
    dichotomy: 'ST',
    question: '여행 도중 멋진 노을을 마주했습니다. \n당신의 첫 반응은?',
    labelMin: '"정말 아름답다..." \n혼자 조용히 이 순간을 온전히 음미한다.', // S
    labelMax:
      '옆에 있는 동행을 바라보며 \n"이것 봐! 정말 멋지지 않아?"라고 감탄을 나눈다.', // T
  },
  {
    id: 6,
    dichotomy: 'ST',
    question: '여행 마지막 날 밤, \n아쉬운 마음을 어떻게 달랠까요?',
    labelMin:
      '각자 방에서 조용히 짐을 싸거나 휴식을 취하며 \n여행을 정리하는 시간을 갖는다.', // S
    labelMax:
      '다 함께 모여 이번 여행에서 가장 좋았던 순간을 \n이야기하며 마지막 밤을 보낸다.', // T
  },
  // PLAN / ADAPTABLE
  {
    id: 7,
    dichotomy: 'PA',
    question: '여행 계획을 세우는 \n당신의 스타일은?',
    labelMin:
      '시간대별 동선과 예산까지 정리된 \n완벽한 계획표가 있어야 마음이 편하다.', // P (계획)
    labelMax:
      '항공권과 첫날 숙소면 충분! \n나머지는 현지에서 마음 가는 대로 정하겠다.', // A (적응)
  },
  {
    id: 8,
    dichotomy: 'PA',
    question: '점심을 먹으러 찾아둔 맛집에 도착! \n하지만 줄이 너무 깁니다.',
    labelMin:
      '기다리는 시간도 여행의 일부. \n계획대로 원래 가려던 곳을 기다린다.', // P
    labelMax:
      '"잘됐다!" 미련 없이 발걸음을 돌려, \n근처를 탐험하며 새로운 맛집을 찾아 나선다.', // A
  },
  {
    id: 9,
    dichotomy: 'PA',
    question: '갑자기 예상치 못한 현지 축제가 \n열린다는 소식을 들었습니다.',
    labelMin: '정해진 계획이 틀어지는 것은 불편하다. \n원래 계획대로 움직인다.', // P
    labelMax:
      '이런 우연이야말로 여행의 묘미! \n오늘의 모든 계획을 취소하고 축제를 즐긴다.', // A
  },
  // EXPLORATION / RELAXATION
  {
    id: 10,
    dichotomy: 'ER',
    question: '보너스 휴가가 갑자기 생긴 만큼, \n행선지를 바로 정해야 합니다.',
    labelMin:
      '언제 또 올지 모를 기회! \n이국적인 매력의 먼 나라로 떠나는 도전을 하겠다.', // E (탐험)
    labelMax:
      '정보가 많고 심리적으로 안정감이 드는 \n국내 혹은 익숙한 근거리 여행지를 선택한다.', // R (휴식)
  },
  {
    id: 11,
    dichotomy: 'ER',
    question: "당신에게 '성공적인 여행'이란?",
    labelMin: '낯선 환경에 부딪히며 \n새로운 나를 발견하고 시야를 넓히는 것.', // E
    labelMax: '완벽한 휴식을 통해 \n에너지를 재충전하고 일상으로 돌아오는 것.', // R
  },
  {
    id: 12,
    dichotomy: 'ER',
    question: '여행지에서의 이상적인 하루 마무리 모습은?',
    labelMin:
      '몸은 조금 피곤해도, 많은 것을 보고 경험했다는 \n뿌듯함을 느끼며 잠드는 것.', // E
    labelMax:
      '따뜻한 스파나 마사지를 받으며 \n하루의 피로를 완전히 풀고 편안하게 잠드는 것.', // R
  },
];
