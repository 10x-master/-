import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Award,
  Users,
  Calendar,
  Ticket,
  DollarSign,
  TrendingUp,
  HeartHandshake,
  Heart,
  Search,
  PhoneCall,
  Clock,
} from "lucide-react";
import { TICKET_PRODUCTS } from "../data/ticketProducts";
import { SuccessStoriesSection } from "./SuccessStoriesSection";
import { ConsultationCalendar } from "./ConsultationCalendar";

interface HomeViewProps {
  onOpenTickets: () => void;
  onOpenChat: () => void;
  onOpenStructure: () => void;
  onOpenRegisterModal: (defaultPlan?: string, schedule?: { date?: string; timeSlot?: string }) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onOpenTickets,
  onOpenChat,
  onOpenStructure,
  onOpenRegisterModal,
}) => {
  // Quick 4-field lead form state right on home
  const [quickName, setQuickName] = useState("");
  const [quickGender, setQuickGender] = useState<"남성" | "여성">("남성");
  const [quickBirthYear, setQuickBirthYear] = useState<number>(1993);
  const [quickRegion, setQuickRegion] = useState("");
  const [quickSubmitted, setQuickSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Home Calendar Interactive State
  const [homeSelectedDate, setHomeSelectedDate] = useState("2026-08-18 (화)");
  const [homeSelectedTimeSlot, setHomeSelectedTimeSlot] = useState("19:00 ~ 20:00 (🌙 직장인 퇴근 후 야간 상담)");

  const handleQuickSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickName.trim() || !quickRegion.trim()) {
      alert("이름과 지역을 입력해주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quickName.trim(),
          gender: quickGender,
          birthYear: Number(quickBirthYear),
          region: quickRegion.trim(),
          interestPlan: "오늘의 연인 5스타 (110만원 - 추천)",
          note: "홈 화면 4대 항목 간편 인입 접수",
        }),
      });
      if (response.ok) {
        setQuickSubmitted(true);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const fiveStarProduct = TICKET_PRODUCTS.find((p) => p.id === "5star")!;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-white text-[#37352f]">
      {/* Notion Page Title & Cover Header */}
      <div className="space-y-3 pb-6 border-b border-[#e3e2e0]">
        <div className="text-4xl sm:text-5xl">🏛️</div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="notion-tag notion-tag-blue font-semibold">4세대 결정사</span>
          <span className="notion-tag notion-tag-yellow font-semibold">27년 경력 인적DB</span>
          <span className="notion-tag notion-tag-green font-semibold">성혼사례비 기반 정직한 매칭</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#37352f] tracking-tight">
          결혼이 필요하신 당신, 최프로가 상담해 드립니다
        </h1>
        <p className="text-sm sm:text-base text-[#787774] leading-relaxed">
          수백만 원 가입비와 의미 없는 횟수 차감에 지치셨나요? 
          <strong> 27년 경력 대표자의 오랜 세월 구축된 인적 데이터베이스</strong>와 
          <strong> 기업 컨설팅의 달인 최프로</strong>가 체계적인 구조적 베이스를 통해 최고의 인재를 연결합니다.
        </p>
      </div>

      {/* Notion Callout: The Truth About Agency Business Models */}
      <div className="notion-callout border border-[#e3e2e0]">
        <span className="text-xl">⚠️</span>
        <div className="text-xs sm:text-sm leading-relaxed text-[#37352f] space-y-1.5">
          <div className="font-bold text-[#eb5757]">
            결정사의 비밀: 왜 '성혼성사비를 빨리 받고 싶어하는 회사'를 선택해야 할까요?
          </div>
          <p className="text-[#787774]">
            결혼정보회사는 1회 만남에 실제 50만 원~100만 원의 막대한 원가가 듭니다. 
            <strong> '성혼성사비'가 없는 회사는 회원이 결혼하면 추가 매출이 끊기기 때문에</strong>, 
            회원이 결혼을 못하게 질질 끌며 초반 1~4회는 맞지 않는 상대를 매칭해 횟수만 차감하는 구조적 문제가 발생합니다.
          </p>
          <p className="text-[#37352f] font-semibold">
            반면 <strong>'오늘의 연인'</strong>은 성혼성사비를 기반으로 
            <strong> 최대한 빠르고 확실하게 성혼을 시키는 정직한 4세대 시스템</strong>으로 운영됩니다.
          </p>
          <button
            onClick={onOpenStructure}
            className="text-xs font-bold text-[#2383e2] hover:underline flex items-center space-x-1 pt-1 cursor-pointer"
          >
            <span>자세한 결정사 구조 분석 읽어보기</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* FEATURED: 33한 매칭체험권 & 5스타(110만원) 강력 추천 블록 */}
      <div className="border border-[#e3e2e0] rounded-xl p-6 bg-[#f7f6f3] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center space-x-2">
              <span className="notion-tag notion-tag-purple font-bold">화제의 프로모션</span>
              <span className="text-xs text-[#787774]">고가 가입비 전 사전 검증</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#37352f] mt-1">
              '33한 매칭체험권' 3대 라인업
            </h2>
          </div>
          <button
            onClick={onOpenTickets}
            className="text-xs font-bold text-[#2383e2] hover:underline flex items-center space-x-1 cursor-pointer self-start"
          >
            <span>체험권 3종 전체 비교보기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 3 Ticket Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* 1 Star */}
          <div className="bg-white p-4 rounded-lg border border-[#e3e2e0] flex flex-col justify-between hover:border-[#2383e2] transition-all">
            <div>
              <div className="flex items-center justify-between">
                <span className="notion-tag notion-tag-gray text-[11px]">입문 1회</span>
                <span className="text-xs text-[#787774]">⭐ 1스타</span>
              </div>
              <h3 className="font-bold text-sm text-[#37352f] mt-2">오늘의 연인 1스타</h3>
              <div className="text-lg font-bold text-[#37352f] mt-1">33만 원</div>
              <p className="text-xs text-[#787774] mt-1">1:1 맞춤 소개팅 1회</p>
            </div>
            <button
              onClick={() => onOpenRegisterModal("오늘의 연인 1스타 (33만원)")}
              className="mt-4 w-full py-1.5 bg-[#f1f1ef] hover:bg-[#e3e2e0] text-[#37352f] rounded text-xs font-semibold cursor-pointer"
            >
              1스타 신청하기
            </button>
          </div>

          {/* 2 Star */}
          <div className="bg-white p-4 rounded-lg border border-[#e3e2e0] flex flex-col justify-between hover:border-[#2383e2] transition-all">
            <div>
              <div className="flex items-center justify-between">
                <span className="notion-tag notion-tag-brown text-[11px]">실속 2회</span>
                <span className="text-xs text-[#787774]">⭐⭐ 2스타</span>
              </div>
              <h3 className="font-bold text-sm text-[#37352f] mt-2">오늘의 연인 2스타</h3>
              <div className="text-lg font-bold text-[#37352f] mt-1">55만 원</div>
              <p className="text-xs text-[#787774] mt-1">1:1 맞춤 소개팅 2회</p>
            </div>
            <button
              onClick={() => onOpenRegisterModal("오늘의 연인 2스타 (55만원)")}
              className="mt-4 w-full py-1.5 bg-[#f1f1ef] hover:bg-[#e3e2e0] text-[#37352f] rounded text-xs font-semibold cursor-pointer"
            >
              2스타 신청하기
            </button>
          </div>

          {/* 5 Star (Recommended) */}
          <div className="bg-white p-4 rounded-lg border-2 border-[#2383e2] relative flex flex-col justify-between shadow-xs">
            <div className="absolute -top-2.5 right-3 bg-[#2383e2] text-white text-[10px] font-bold px-2 py-0.5 rounded">
              ★ 최프로 강력 추천 BEST
            </div>
            <div>
              <div className="flex items-center justify-between">
                <span className="notion-tag notion-tag-blue text-[11px]">올인원 5회+파티</span>
                <span className="text-xs text-[#2383e2] font-bold">⭐⭐⭐⭐⭐ 5스타</span>
              </div>
              <h3 className="font-bold text-sm text-[#37352f] mt-2">오늘의 연인 5스타</h3>
              <div className="text-lg font-bold text-[#2383e2] mt-1">110만 원</div>
              <p className="text-xs font-medium text-[#37352f] mt-1">
                1:1 소개팅 5회 + 로테이션 파티 1회
              </p>
              <div className="mt-2 text-[11px] text-[#787774] bg-[#f7f6f3] p-2 rounded">
                ✓ 1회당 약 18만원 수준 압도적 가성비<br />
                ✓ 27년 DB 최우선 집중 매칭
              </div>
            </div>
            <button
              onClick={() => onOpenRegisterModal("오늘의 연인 5스타 (110만원 - 강력 추천)")}
              className="mt-4 w-full py-2 bg-[#2383e2] hover:bg-[#1a73e8] text-white rounded text-xs font-bold transition-colors cursor-pointer"
            >
              5스타 우선 예약하기 ➔
            </button>
          </div>
        </div>
      </div>

      {/* QUICK INFLOW DB SECTION: 딱 4가지 정보로 진성 회원 풀 매칭 조회 */}
      <div className="border border-[#e3e2e0] rounded-xl p-6 sm:p-7 bg-white space-y-5 shadow-xs">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl">📋</span>
              <h2 className="text-base sm:text-lg font-bold text-[#37352f]">
                [빠른 매칭 접수] 딱 4개 정보로 최프로의 인재 풀 대조하기
              </h2>
            </div>
            <p className="text-xs text-[#787774] mt-1">
              이름, 성별, 생년, 지역 4가지만 남겨주시면 27년 인적 DB에서 매칭 가능한 후보군을 무료로 1차 분석해 드립니다.
            </p>
          </div>
        </div>

        {!quickSubmitted ? (
          <form onSubmit={handleQuickSubmit} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 items-end">
              {/* 1. Name */}
              <div>
                <label className="block text-xs font-semibold text-[#37352f] mb-1">
                  1. 이름 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={quickName}
                  onChange={(e) => setQuickName(e.target.value)}
                  placeholder="예: 홍길동"
                  className="w-full px-3 py-2 bg-white border border-[#d3d1cb] rounded text-xs focus:outline-none focus:border-[#2383e2]"
                />
              </div>

              {/* 2. Gender */}
              <div>
                <label className="block text-xs font-semibold text-[#37352f] mb-1">
                  2. 성별 <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setQuickGender("남성")}
                    className={`py-2 rounded text-xs font-semibold cursor-pointer border ${
                      quickGender === "남성"
                        ? "bg-[#2383e2] text-white border-[#2383e2]"
                        : "bg-white text-[#37352f] border-[#d3d1cb]"
                    }`}
                  >
                    남성
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickGender("여성")}
                    className={`py-2 rounded text-xs font-semibold cursor-pointer border ${
                      quickGender === "여성"
                        ? "bg-[#e03e3e] text-white border-[#e03e3e]"
                        : "bg-white text-[#37352f] border-[#d3d1cb]"
                    }`}
                  >
                    여성
                  </button>
                </div>
              </div>

              {/* 3. Birth Year */}
              <div>
                <label className="block text-xs font-semibold text-[#37352f] mb-1">
                  3. 생년 (4자리) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min={1960}
                  max={2007}
                  value={quickBirthYear}
                  onChange={(e) => setQuickBirthYear(Number(e.target.value))}
                  placeholder="예: 1993"
                  className="w-full px-3 py-2 bg-white border border-[#d3d1cb] rounded text-xs focus:outline-none focus:border-[#2383e2]"
                />
              </div>

              {/* 4. Region */}
              <div>
                <label className="block text-xs font-semibold text-[#37352f] mb-1">
                  4. 지역 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={quickRegion}
                  onChange={(e) => setQuickRegion(e.target.value)}
                  placeholder="예: 서울 강남 / 분당"
                  className="w-full px-3 py-2 bg-white border border-[#d3d1cb] rounded text-xs focus:outline-none focus:border-[#2383e2]"
                />
              </div>

              {/* 오른쪽 배치: '오늘의 연인 확인하기' 버튼 */}
              <div className="sm:col-span-2 md:col-span-4 lg:col-span-1">
                <label className="hidden lg:block text-xs font-semibold text-transparent mb-1 select-none">
                  확인
                </label>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2 px-3 bg-[#2383e2] hover:bg-[#1a73e8] text-white font-bold text-xs rounded transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs h-[37px]"
                >
                  {isSubmitting ? (
                    <span>인재풀 대조 중...</span>
                  ) : (
                    <>
                      <Heart className="w-3.5 h-3.5 fill-white shrink-0" />
                      <span className="whitespace-nowrap">오늘의 연인 확인하기</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="p-5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-xl text-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-bold text-sm text-[#37352f]">
                  '{quickName}' 님을 위한 오늘의 연인 인재 풀 1차 대조 완료
                </span>
                <span className="notion-tag notion-tag-blue text-[10px]">매칭 후보군 분석됨</span>
              </div>
              <button
                onClick={() => setQuickSubmitted(false)}
                className="text-xs text-[#787774] hover:text-[#37352f] underline font-medium cursor-pointer"
              >
                다시 조회하기
              </button>
            </div>

            <div className="p-3 bg-white border border-[#e3e2e0] rounded-lg text-[#37352f] text-xs space-y-1.5">
              <p>
                • <strong>접수 정보:</strong> {quickGender} · {quickBirthYear}년생(만 {2026 - quickBirthYear}세) · {quickRegion} 거주/활동
              </p>
              <p className="text-[#787774]">
                • 27년 데이터베이스 기반으로 해당 연령·지역의 최적 매칭 후보군이 성공적으로 선별되었습니다. 최프로 전담팀에서 1차 매칭 프로필 리포트를 준비 중입니다.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => onOpenRegisterModal("오늘의 연인 5스타 (110만원 - 강력 추천)")}
                className="px-3.5 py-1.5 bg-[#2383e2] hover:bg-[#1a73e8] text-white rounded text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1"
              >
                <span>5스타 매칭 우선권 배정받기</span>
                <span>➔</span>
              </button>
              <button
                onClick={onOpenChat}
                className="px-3 py-1.5 border border-[#d3d1cb] hover:bg-[#f1f1ef] text-[#37352f] rounded text-xs font-semibold cursor-pointer"
              >
                최프로 1:1 상담 연결
              </button>
            </div>
          </div>
        )}
      </div>

      {/* PRO CHOI 27-YEAR PROVEN MARRIAGE SUCCESS STORIES (ANONYMOUS DATA) */}
      <SuccessStoriesSection onOpenRegisterModal={onOpenRegisterModal} />

      {/* INTERACTIVE 1:1 CONSULTATION SCHEDULING CALENDAR SECTION */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#37352f] flex items-center space-x-2">
              <span>📅</span>
              <span>최프로 1:1 직통 유선 상담 실시간 일정 조율</span>
              <span className="notion-tag notion-tag-blue text-[11px] font-bold">무료 사전 진단</span>
            </h2>
            <p className="text-xs text-[#787774] mt-0.5">
              원하시는 날짜와 시간대를 직접 선택하시면, 최프로 전담팀이 해당 일시에 맞춰 1:1 전화 연결을 드립니다.
            </p>
          </div>
          <button
            onClick={() =>
              onOpenRegisterModal("최프로 1:1 심층 상담 우선 예약", {
                date: homeSelectedDate,
                timeSlot: homeSelectedTimeSlot,
              })
            }
            className="px-4 py-2 bg-[#2383e2] hover:bg-[#1a73e8] text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-sm shrink-0"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>선택한 시간대로 예약 접수하기</span>
            <span>➔</span>
          </button>
        </div>

        {/* Calendar Component */}
        <ConsultationCalendar
          selectedDate={homeSelectedDate}
          selectedTimeSlot={homeSelectedTimeSlot}
          onSelectSchedule={({ date, timeSlot }) => {
            setHomeSelectedDate(date);
            setHomeSelectedTimeSlot(timeSlot);
          }}
        />

        {/* Selected Banner CTA */}
        <div className="p-4 bg-gradient-to-r from-blue-50/70 to-indigo-50/70 rounded-xl border border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="space-y-0.5 text-center sm:text-left">
            <div className="text-xs font-black text-[#37352f] flex items-center justify-center sm:justify-start space-x-1.5">
              <Clock className="w-4 h-4 text-[#2383e2]" />
              <span>현재 선택된 상담 일정:</span>
              <span className="text-[#2383e2] font-black underline underline-offset-2">
                {homeSelectedDate} · {homeSelectedTimeSlot}
              </span>
            </div>
            <p className="text-[11px] text-[#787774]">
              가입 권유나 강요 없이, 27년 데이터베이스 기반 성혼 가능성을 정직하게 진단해 드립니다.
            </p>
          </div>

          <button
            onClick={() =>
              onOpenRegisterModal("최프로 1:1 심층 상담 우선 예약", {
                date: homeSelectedDate,
                timeSlot: homeSelectedTimeSlot,
              })
            }
            className="w-full sm:w-auto px-5 py-2.5 bg-[#37352f] hover:bg-[#222] text-white rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs"
          >
            <span>이 일정으로 유선 상담 신청</span>
            <span>➔</span>
          </button>
        </div>
      </div>

      {/* Why 'Todays Lover' is the 4th Generation Agency */}
      <div className="space-y-4 pt-2">
        <h2 className="text-lg font-bold text-[#37352f] flex items-center space-x-2">
          <span>💎</span>
          <span>'오늘의 연인' 4세대 결혼정보회사의 4대 핵심 베이스</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg border border-[#e3e2e0] bg-white space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="notion-tag notion-tag-blue text-xs font-bold">Base 01</span>
              <h3 className="font-bold text-sm text-[#37352f]">27년 경력의 인적 데이터베이스</h3>
            </div>
            <p className="text-xs text-[#787774] leading-relaxed">
              수십 년간 대기업, 전문직, 공공기관, 자산가 네트워크를 통해 구축된 검증된 진성 회원 풀을 보유하여 알짜배기 매칭이 가능합니다.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[#e3e2e0] bg-white space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="notion-tag notion-tag-purple text-xs font-bold">Base 02</span>
              <h3 className="font-bold text-sm text-[#37352f]">기업 컨설팅 달인 최프로의 구조 설계</h3>
            </div>
            <p className="text-xs text-[#787774] leading-relaxed">
              단순 매칭이 아닌 두 사람의 성장 가능성, 재정관, 의사소통 구조까지 체계적으로 진단하여 파트너십 성혼 모델을 완성합니다.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[#e3e2e0] bg-white space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="notion-tag notion-tag-green text-xs font-bold">Base 03</span>
              <h3 className="font-bold text-sm text-[#37352f]">성혼성사비 중심의 정직한 인센티브</h3>
            </div>
            <p className="text-xs text-[#787774] leading-relaxed">
              가입비 장사가 아닌 '빠른 성혼'을 목표로 합니다. 성혼 시 성공보수(330만원)를 받는 구조이므로 매칭 횟수를 질질 끌 이유가 없습니다.
            </p>
          </div>

          <div className="p-4 rounded-lg border border-[#e3e2e0] bg-white space-y-1.5">
            <div className="flex items-center space-x-2">
              <span className="notion-tag notion-tag-orange text-xs font-bold">Base 04</span>
              <h3 className="font-bold text-sm text-[#37352f]">1:1 소개팅 + 로테이션 파티 결합</h3>
            </div>
            <p className="text-xs text-[#787774] leading-relaxed">
              단 한 번의 1:1 만남의 긴장감을 넘어, 다채로운 자연스러운 모임(로테이션 파티)을 통해 본연의 매력을 발휘할 수 있는 환경을 제공합니다.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#e3e2e0]">
        <button
          onClick={onOpenChat}
          className="p-5 rounded-xl border border-[#e3e2e0] bg-[#f7f6f3] text-left hover:border-[#37352f] transition-all cursor-pointer space-y-2 group"
        >
          <div className="text-2xl">💬</div>
          <h3 className="font-bold text-sm text-[#37352f] group-hover:text-[#2383e2]">
            최프로와 1:1 상담 나누기
          </h3>
          <p className="text-xs text-[#787774]">
            결정사 고민, 내 이상형 매칭 전략, 현실적인 결혼 준비에 대해 최프로에게 물어보세요.
          </p>
        </button>

        <button
          onClick={() => onOpenRegisterModal("오늘의 연인 5스타 (110만원 - 강력 추천)")}
          className="p-5 rounded-xl border-2 border-[#2383e2] bg-white text-left hover:bg-[#f7f6f3] transition-all cursor-pointer space-y-2 group"
        >
          <div className="text-2xl">🎟️</div>
          <div className="flex items-center space-x-2">
            <h3 className="font-bold text-sm text-[#2383e2]">
              33한 매칭체험권 5스타 신청
            </h3>
            <span className="notion-tag notion-tag-yellow text-[10px]">110만원</span>
          </div>
          <p className="text-xs text-[#787774]">
            소개팅 5회 + 로테이션 파티 1회 무료. 가장 높은 성혼율을 자랑하는 베스트 상품.
          </p>
        </button>
      </div>
    </div>
  );
};
