export type TabType = "home" | "tickets" | "chat" | "structure" | "leads";

export interface LeadEntry {
  id: string;
  name: string;        // 1. 이름
  gender: "남성" | "여성"; // 2. 성별
  birthYear: number;   // 3. 생년 (예: 1992)
  region: string;      // 4. 지역 (예: 서울 강남구, 경기 수원 등)
  interestPlan?: string; // 관심 상품 (1스타, 2스타, 5스타 등)
  phone?: string;
  note?: string;
  preferredDate?: string;      // 1:1 유선 상담 희망일 (예: "2026-08-19 (수)")
  preferredTimeSlot?: string;  // 1:1 유선 상담 희망 시간대 (예: "19:00 ~ 20:00 (퇴근 후 야간 상담)")
  consultType?: string;        // 상담 유형 (예: "1:1 유선 심층 상담")
  createdAt: string;
  status: "신규접수" | "상담대기" | "매칭진행중" | "성혼완료";
}

export interface TicketProduct {
  id: "1star" | "2star" | "5star";
  stars: number;
  name: string;
  price: string;
  priceNumber: number;
  meetingSummary: string;
  description: string;
  badge?: string;
  isRecommended: boolean;
  unitPriceComparison: string;
  benefits: string[];
  terms: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface CounselorTopic {
  id: string;
  title: string;
  description: string;
  prompt: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  label: string;
  category: "morning" | "afternoon" | "evening" | "night";
  isPopular?: boolean;
  isAvailable: boolean;
}
