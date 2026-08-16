export interface SuccessStory {
  id: string;
  category: "5star" | "party" | "professional" | "fast" | "general";
  title: string;
  coupleInfo: {
    male: { age: string; job: string; region: string };
    female: { age: string; job: string; region: string };
  };
  productUsed: string;
  productPlanName: string; // Used for preselecting in modal
  meetingCount: string;
  datingDuration: string;
  keyMatchingPoint: string;
  reviewQuote: string;
  detailedReview: string;
  tags: string[];
  marriageDate: string;
  successFeePaid: boolean;
}

export const SUCCESS_METRICS = {
  cumulativeCouples: "1,840+",
  avgMeetingToDating: "2.1회",
  fiveStarSuccessRate: "74.8%",
  trustSatisfaction: "98.4%",
  experienceYears: "27년",
};

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "story-1",
    category: "5star",
    title: "가치관과 라이프스타일 100% 일치로 5개월 만에 결혼 확정",
    coupleInfo: {
      male: { age: "33세 (93년생)", job: "대기업 IT 연구원", region: "경기 성남 분당" },
      female: { age: "31세 (95년생)", job: "외국계 브랜드 마케터", region: "서울 송파" },
    },
    productUsed: "오늘의 연인 5스타 (110만원)",
    productPlanName: "오늘의 연인 5스타 (110만원 - 강력 추천)",
    meetingCount: "소개팅 2회차 + 로테이션 파티 교류",
    datingDuration: "교제 5개월 후 성혼",
    keyMatchingPoint: "주말 러닝/캠핑 취미와 독립적인 커리어 존중 가치관 정밀 대조",
    reviewQuote: "타 결정사에서 400만원 내고 영혼 없는 매칭에 지쳤었는데, 최프로님 5스타로 2번째 만남에서 평생의 반려자를 만났습니다.",
    detailedReview: "타 대형 결정사에선 1년 동안 등급표만 따지며 시간만 끌었습니다. 오늘의 연인은 최프로님이 직접 프로필을 감수하고, 1:1 소개팅뿐만 아니라 프라이빗 로테이션 파티 초대까지 묶여있어 자연스럽게 상대방의 인성을 볼 수 있었습니다. 교제 5개월 만에 양가 상견례를 마치고 성혼사례비 330만원을 기쁜 마음으로 입금했습니다.",
    tags: ["5스타추천", "30대초반", "라이프스타일일치", "5개월성혼"],
    marriageDate: "2026년 봄 성혼",
    successFeePaid: true,
  },
  {
    id: "story-2",
    category: "fast",
    title: "1스타 33만원 1회 체험권으로 첫 만남에서 인생 반려자 발견",
    coupleInfo: {
      male: { age: "34세 (92년생)", job: "금융공기업 본사", region: "서울 영등포 여의도" },
      female: { age: "31세 (95년생)", job: "중등 교사 (공립)", region: "서울 마포" },
    },
    productUsed: "오늘의 연인 1스타 (33만원)",
    productPlanName: "오늘의 연인 1스타 (33만원)",
    meetingCount: "1:1 소개팅 단 1회차",
    datingDuration: "교제 8개월 후 성혼",
    keyMatchingPoint: "안정적인 가정 지향성과 재정관, 주말 휴식 루틴의 완벽한 조화",
    reviewQuote: "33만원 1회 체험권이라 반신반의했는데, 최프로님이 첫 판부터 가장 확률 높은 진성 회원을 보내주셔서 단 1회 만에 끝났습니다.",
    detailedReview: "기존 결정사는 성혼비가 없어서 1~3회차에 일부러 엉뚱한 상대를 보낸다는 사실을 최프로님 칼럼을 보고 알았습니다. 오늘의 연인은 성혼성사비를 빨리 받고 싶어 하기에 처음부터 최고의 상대를 연결해주더군요. 첫 만남에서 카페 마감시간까지 4시간 동안 대화가 끊이지 않았습니다.",
    tags: ["1스타성공", "1회차종결", "금융공기업", "교사"],
    marriageDate: "2025년 겨울 성혼",
    successFeePaid: true,
  },
  {
    id: "story-3",
    category: "party",
    title: "1:1의 어색함을 깬 '프라이빗 로테이션 파티'에서 시작된 운명",
    coupleInfo: {
      male: { age: "35세 (91년생)", job: "스타트업 테크 리드(개발)", region: "서울 서초 강남" },
      female: { age: "33세 (93년생)", job: "대학병원 책임간호사", region: "서울 송파" },
    },
    productUsed: "오늘의 연인 5스타 (파티 1회 무료 포함)",
    productPlanName: "오늘의 연인 5스타 (110만원 - 강력 추천)",
    meetingCount: "로테이션 파티 1회 + 1:1 애프터 조율",
    datingDuration: "교제 6개월 후 성혼",
    keyMatchingPoint: "1:1 대화의 긴장감을 낮추는 파티 환경 제공 및 교대근무 이해심 분석",
    reviewQuote: "1:1 자리에선 긴장을 많이 하는 편인데, 프라이빗 와인 파티에서 자연스럽게 대화하며 서로의 따뜻한 성품을 발견했습니다.",
    detailedReview: "개발자 직업상 소개팅 자리가 낯설고 어려웠는데, 5스타에 포함된 10~20인 로테이션 파티가 신의 한 수였습니다. 편안한 분위기 속에서 대화 후 최프로 전담팀의 센스 있는 애프터 매칭 덕분에 연인으로 발전했고, 올해 결혼식을 올립니다.",
    tags: ["로테이션파티", "5스타", "자연스러운만남", "스타트업"],
    marriageDate: "2026년 가을 성혼",
    successFeePaid: true,
  },
  {
    id: "story-4",
    category: "professional",
    title: "바쁜 전문직의 시간과 에너지를 아껴준 고효율 2스타 매칭",
    coupleInfo: {
      male: { age: "37세 (89년생)", job: "공인회계사 (대형법인)", region: "서울 강남" },
      female: { age: "34세 (92년생)", job: "약사 (개국 준비)", region: "경기 성남 판교" },
    },
    productUsed: "오늘의 연인 2스타 (55만원)",
    productPlanName: "오늘의 연인 2스타 (55만원)",
    meetingCount: "1:1 소개팅 2회차",
    datingDuration: "교제 7개월 후 성혼",
    keyMatchingPoint: "전문직 특유의 격무 일정 이해와 상호 신뢰 기반의 성숙한 소통 코드",
    reviewQuote: "야근과 출장이 잦아 시간 낭비할 여유가 없었는데, 딱 2번의 만남만으로 성혼까지 직행했습니다.",
    detailedReview: "수백만 원 가입비 내고 시간 뺏기기 싫어 2스타(55만원)로 시작했습니다. 1회차 피드백 후 최프로님이 미세하게 이상형 조건을 보정해주셨고, 2회차에 만난 지금의 신부와 가치관이 톱니바퀴처럼 맞아떨어졌습니다. 진정한 프로페셔널 매칭입니다.",
    tags: ["전문직", "2스타", "회계사", "약사", "시간절약"],
    marriageDate: "2025년 가을 성혼",
    successFeePaid: true,
  },
  {
    id: "story-5",
    category: "general",
    title: "40대 초반 사업가와 연구원의 품격 있는 만남과 성혼",
    coupleInfo: {
      male: { age: "42세 (84년생)", job: "제조/유통 법인 대표", region: "서울 용산 / 경기" },
      female: { age: "38세 (88년생)", job: "국책연구기관 선임연구원", region: "서울 서초" },
    },
    productUsed: "오늘의 연인 5스타 (110만원)",
    productPlanName: "오늘의 연인 5스타 (110만원 - 강력 추천)",
    meetingCount: "소개 3회차 매칭",
    datingDuration: "교제 9개월 후 성혼",
    keyMatchingPoint: "나이와 사업 리스크를 포용하는 정서적 안정감과 품격 있는 대화",
    reviewQuote: "나이 때문에 결정사에서 무시당하거나 자존감 깎일까 두려웠는데, 27년 연륜의 최프로님은 격려와 품격을 지켜주셨습니다.",
    detailedReview: "사업체를 운영하다 보니 40대가 훌쩍 넘었습니다. 최프로님은 제 사회적 성취와 내면의 고독을 깊이 이해해주셨고, 외모나 스펙 등급이 아니라 진심으로 의지할 수 있는 온화하고 지적인 배우자를 찾아주셨습니다.",
    tags: ["40대성혼", "법인대표", "연구원", "5스타", "27년노하우"],
    marriageDate: "2026년 봄 성혼",
    successFeePaid: true,
  },
  {
    id: "story-6",
    category: "fast",
    title: "수도권 장거리 극복: 동선과 생활권을 배려한 섬세한 매칭",
    coupleInfo: {
      male: { age: "32세 (94년생)", job: "반도체 대기업 엔지니어", region: "경기 수원/화성" },
      female: { age: "30세 (96년생)", job: "중견기업 인사(HR)", region: "서울 강남" },
    },
    productUsed: "오늘의 연인 5스타 (110만원)",
    productPlanName: "오늘의 연인 5스타 (110만원 - 강력 추천)",
    meetingCount: "소개 1회차 매칭",
    datingDuration: "교제 4개월 만에 결혼 약속",
    keyMatchingPoint: "신분당선 생활권 고려 및 평일/주말 데이트 동선 최적화",
    reviewQuote: "수원-강남 출퇴근 동선까지 세심하게 계산해서 주말 데이트가 편한 분을 소개해주신 디테일에 감탄했습니다.",
    detailedReview: "지역과 생활권이 안 맞으면 연애가 금방 지치는데, 최프로님은 27년 데이터베이스에서 동선과 퇴근 후 만남까지 고려해 매칭해주셨습니다. 1회차 소개팅 후 바로 4개월 만에 결혼을 약속했습니다.",
    tags: ["동선배려", "5스타", "대기업", "초단기성혼"],
    marriageDate: "2026년 여름 성혼",
    successFeePaid: true,
  },
];
