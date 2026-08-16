import React, { useState, useEffect } from "react";
import {
  X,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Heart,
  User,
  Calendar as CalendarIcon,
  MapPin,
  Phone,
  MessageSquare,
  Star,
  Clock,
  PhoneCall,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { LeadEntry } from "../types";
import { ConsultationCalendar } from "./ConsultationCalendar";

interface LeadRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultPlan?: string;
  initialSchedule?: { date?: string; timeSlot?: string };
  onSuccess?: (lead: LeadEntry) => void;
}

// Helper to normalize plan strings into canonical options
export function normalizePlanName(plan?: string): string {
  if (!plan) return "오늘의 연인 5스타 (110만원 - 강력 추천)";
  if (plan.includes("1스타") || plan.includes("1star") || plan.includes("33만")) {
    return "오늘의 연인 1스타 (33만원)";
  }
  if (plan.includes("2스타") || plan.includes("2star") || plan.includes("55만")) {
    return "오늘의 연인 2스타 (55만원)";
  }
  if (plan.includes("5스타") || plan.includes("5star") || plan.includes("110만") || plan.includes("Five Stars")) {
    return "오늘의 연인 5스타 (110만원 - 강력 추천)";
  }
  if (plan.includes("상담")) {
    return "최프로 1:1 심층 상담 우선 예약";
  }
  return plan;
}

export const LeadRegisterModal: React.FC<LeadRegisterModalProps> = ({
  isOpen,
  onClose,
  defaultPlan = "오늘의 연인 5스타 (110만원 - 강력 추천)",
  initialSchedule,
  onSuccess,
}) => {
  const [name, setName] = useState("");
  const [gender, setGender] = useState<"남성" | "여성">("남성");
  const [birthYear, setBirthYear] = useState<number>(1993);
  const [region, setRegion] = useState("");
  const [interestPlan, setInterestPlan] = useState(() => normalizePlanName(defaultPlan));
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");

  // Preferred Consultation Schedule
  const [preferredDate, setPreferredDate] = useState<string>(
    initialSchedule?.date || "2026-08-18 (화)"
  );
  const [preferredTimeSlot, setPreferredTimeSlot] = useState<string>(
    initialSchedule?.timeSlot || "19:00 ~ 20:00 (🌙 퇴근 후 야간 상담)"
  );
  const [isCalendarOpen, setIsCalendarOpen] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [registeredLead, setRegisteredLead] = useState<LeadEntry | null>(null);

  // Sync state whenever modal is opened
  useEffect(() => {
    if (isOpen) {
      if (defaultPlan) {
        setInterestPlan(normalizePlanName(defaultPlan));
      }
      if (initialSchedule?.date) {
        setPreferredDate(initialSchedule.date);
      }
      if (initialSchedule?.timeSlot) {
        setPreferredTimeSlot(initialSchedule.timeSlot);
      }
    }
  }, [isOpen, defaultPlan, initialSchedule]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("이름을 입력해주세요.");
      return;
    }
    if (!birthYear || birthYear < 1960 || birthYear > 2007) {
      alert("올바른 출생연도를 입력해주세요 (예: 1992).");
      return;
    }
    if (!region.trim()) {
      alert("거주 지역을 입력해주세요 (예: 서울 강남구, 경기 성남시).");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          gender,
          birthYear: Number(birthYear),
          region: region.trim(),
          interestPlan,
          phone: phone.trim(),
          note: note.trim(),
          preferredDate,
          preferredTimeSlot,
          consultType: "1:1 유선 심층 상담",
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "등록 실패");
      }

      setRegisteredLead(data.lead);
      setIsCompleted(true);
      if (onSuccess && data.lead) {
        onSuccess(data.lead);
      }
    } catch (err: any) {
      alert("상담 접수 중 오류가 발생했습니다: " + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setIsCompleted(false);
    setName("");
    setRegion("");
    setPhone("");
    setNote("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-xl border border-[#e3e2e0] max-w-xl w-full max-h-[92vh] overflow-y-auto p-5 sm:p-7 shadow-2xl relative text-[#37352f] flex flex-col justify-between">
        {/* Top Close Button (X) */}
        <button
          onClick={handleResetAndClose}
          aria-label="닫기"
          className="absolute top-4 right-4 p-1.5 text-[#9b9a97] hover:text-[#37352f] rounded hover:bg-[#f1f1ef] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div>
            {/* Notion Header */}
            <div className="flex items-center space-x-2.5 mb-2 pr-8">
              <span className="text-2xl">💌</span>
              <div>
                <h2 className="text-lg font-bold text-[#37352f]">
                  최프로의 1:1 맞춤 매칭 & 유선 상담 예약 접수
                </h2>
                <p className="text-xs text-[#787774]">
                  희망 상품 선택과 함께 상담 희망 일시를 조율하시면 전담팀이 1:1로 직접 연결됩니다.
                </p>
              </div>
            </div>

            {/* Notion Callout */}
            <div className="notion-callout my-3 border border-[#e3e2e0]">
              <span className="text-base">💡</span>
              <div className="text-xs leading-relaxed text-[#37352f]">
                <strong className="font-semibold block mb-0.5">27년 경력 최프로의 직통 유선 상담</strong>
                불필요한 스펙 가스라이팅 없이, 서로의 가치관과 라이프스타일이 어우러지는 최적의 인재 풀을 사전 대조해 드립니다.
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Product / Plan Selector (Visual Chips + Pre-selected indicator) */}
              <div className="bg-[#f7f6f3] p-3.5 rounded-lg border border-[#e3e2e0] space-y-2">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-xs text-[#37352f] flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>신청 접수 상품 선택</span>
                  </label>
                  <span className="text-[11px] text-[#2383e2] font-semibold">
                    현재 선택: {interestPlan.includes("5스타") ? "5스타 (110만)" : interestPlan.includes("2스타") ? "2스타 (55만)" : interestPlan.includes("1스타") ? "1스타 (33만)" : "1:1 맞춤 상담"}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {/* 1 Star Chip */}
                  <button
                    type="button"
                    onClick={() => setInterestPlan("오늘의 연인 1스타 (33만원)")}
                    className={`p-2 rounded border text-left cursor-pointer transition-all ${
                      interestPlan.includes("1스타")
                        ? "bg-white border-[#2383e2] ring-2 ring-[#2383e2]/20 shadow-xs"
                        : "bg-white/60 border-[#d3d1cb] hover:bg-white text-[#787774]"
                    }`}
                  >
                    <div className="text-[10px] font-semibold text-[#787774]">⭐ 1회 체험</div>
                    <div className="font-bold text-xs text-[#37352f] mt-0.5">1스타</div>
                    <div className="text-[11px] text-[#2383e2] font-bold">33만 원</div>
                  </button>

                  {/* 2 Star Chip */}
                  <button
                    type="button"
                    onClick={() => setInterestPlan("오늘의 연인 2스타 (55만원)")}
                    className={`p-2 rounded border text-left cursor-pointer transition-all ${
                      interestPlan.includes("2스타")
                        ? "bg-white border-[#2383e2] ring-2 ring-[#2383e2]/20 shadow-xs"
                        : "bg-white/60 border-[#d3d1cb] hover:bg-white text-[#787774]"
                    }`}
                  >
                    <div className="text-[10px] font-semibold text-[#787774]">⭐⭐ 2회 실속</div>
                    <div className="font-bold text-xs text-[#37352f] mt-0.5">2스타</div>
                    <div className="text-[11px] text-[#2383e2] font-bold">55만 원</div>
                  </button>

                  {/* 5 Star Chip (Recommended) */}
                  <button
                    type="button"
                    onClick={() => setInterestPlan("오늘의 연인 5스타 (110만원 - 강력 추천)")}
                    className={`p-2 rounded border text-left cursor-pointer transition-all relative ${
                      interestPlan.includes("5스타")
                        ? "bg-white border-[#2383e2] ring-2 ring-[#2383e2]/20 shadow-xs"
                        : "bg-white/60 border-[#d3d1cb] hover:bg-white text-[#787774]"
                    }`}
                  >
                    <div className="absolute -top-1.5 right-1 bg-[#2383e2] text-white text-[8px] px-1 rounded font-bold">
                      추천
                    </div>
                    <div className="text-[10px] font-semibold text-amber-600">⭐⭐⭐⭐⭐ 5회+파티</div>
                    <div className="font-bold text-xs text-[#37352f] mt-0.5">5스타</div>
                    <div className="text-[11px] text-[#2383e2] font-bold">110만 원</div>
                  </button>
                </div>

                <select
                  value={interestPlan}
                  onChange={(e) => setInterestPlan(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-white border border-[#d3d1cb] rounded focus:outline-none focus:border-[#2383e2] text-xs mt-1"
                >
                  <option value="오늘의 연인 5스타 (110만원 - 강력 추천)">
                    ★ 오늘의 연인 5스타 (110만원 - 소개 5회 + 파티 1회 / 강력 추천)
                  </option>
                  <option value="오늘의 연인 2스타 (55만원)">
                    오늘의 연인 2스타 (55만원 - 맞춤 소개 2회)
                  </option>
                  <option value="오늘의 연인 1스타 (33만원)">
                    오늘의 연인 1스타 (33만원 - 맞춤 소개 1회)
                  </option>
                  <option value="최프로 1:1 심층 상담 우선 예약">
                    최프로 1:1 심층 상담 우선 예약 (맞춤 컨설팅)
                  </option>
                </select>
              </div>

              {/* 1. Name */}
              <div>
                <label className="block font-semibold text-[#37352f] mb-1 flex items-center space-x-1">
                  <User className="w-3.5 h-3.5 text-[#787774]" />
                  <span>1. 이름 (실명 또는 닉네임) <span className="text-red-500">*</span></span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 김민준"
                  className="w-full px-3 py-2 bg-white border border-[#d3d1cb] rounded focus:outline-none focus:border-[#2383e2] focus:ring-1 focus:ring-[#2383e2] text-sm"
                />
              </div>

              {/* 2. Gender */}
              <div>
                <label className="block font-semibold text-[#37352f] mb-1">
                  2. 성별 <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGender("남성")}
                    className={`py-2 rounded border text-xs font-semibold cursor-pointer transition-all ${
                      gender === "남성"
                        ? "bg-[#2383e2] text-white border-[#2383e2]"
                        : "bg-white text-[#37352f] border-[#d3d1cb] hover:bg-[#f7f6f3]"
                    }`}
                  >
                    남성 (Male)
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender("여성")}
                    className={`py-2 rounded border text-xs font-semibold cursor-pointer transition-all ${
                      gender === "여성"
                        ? "bg-[#e03e3e] text-white border-[#e03e3e]"
                        : "bg-white text-[#37352f] border-[#d3d1cb] hover:bg-[#f7f6f3]"
                    }`}
                  >
                    여성 (Female)
                  </button>
                </div>
              </div>

              {/* 3. Birth Year */}
              <div>
                <label className="block font-semibold text-[#37352f] mb-1 flex items-center space-x-1">
                  <CalendarIcon className="w-3.5 h-3.5 text-[#787774]" />
                  <span>3. 생년 (출생연도 4자리) <span className="text-red-500">*</span></span>
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    required
                    min={1960}
                    max={2007}
                    value={birthYear}
                    onChange={(e) => setBirthYear(Number(e.target.value))}
                    placeholder="예: 1992"
                    className="w-full px-3 py-2 bg-white border border-[#d3d1cb] rounded focus:outline-none focus:border-[#2383e2] text-sm"
                  />
                  <span className="text-[#787774] whitespace-nowrap">
                    (만 {2026 - birthYear}세)
                  </span>
                </div>
              </div>

              {/* 4. Region */}
              <div>
                <label className="block font-semibold text-[#37352f] mb-1 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-[#787774]" />
                  <span>4. 활동/거주 지역 <span className="text-red-500">*</span></span>
                </label>
                <input
                  type="text"
                  required
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder="예: 서울 강남구 / 경기 성남시 / 부산 해운대구 등"
                  className="w-full px-3 py-2 bg-white border border-[#d3d1cb] rounded focus:outline-none focus:border-[#2383e2] text-sm"
                />
              </div>

              {/* Phone (Required for telephone consultation) */}
              <div>
                <label className="block font-semibold text-[#37352f] mb-1 flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5 text-[#2383e2]" />
                  <span>연락처 (1:1 유선 상담 통화용) <span className="text-red-500">*</span></span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="예: 010-1234-5678"
                  className="w-full px-3 py-2 bg-white border border-[#d3d1cb] rounded focus:outline-none focus:border-[#2383e2] text-sm font-medium"
                />
                <p className="text-[11px] text-[#787774] mt-1">
                  지정하신 예약 일시에 맞춰 최프로 전담팀이 1:1로 직접 유선 전화를 드립니다.
                </p>
              </div>

              {/* 5. CONSULTATION SCHEDULE BOOKING CALENDAR (INTERACTIVE) */}
              <div className="border border-[#e3e2e0] rounded-xl overflow-hidden bg-[#fafafa]">
                <div
                  onClick={() => setIsCalendarOpen(!isCalendarOpen)}
                  className="p-3.5 bg-[#f7f6f3] border-b border-[#e3e2e0] flex items-center justify-between cursor-pointer hover:bg-[#f1f1ef] transition-colors"
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-base">📅</span>
                    <div>
                      <div className="font-bold text-xs text-[#37352f] flex items-center space-x-1.5">
                        <span>최프로 1:1 유선 상담 희망 일시 선택</span>
                        <span className="notion-tag notion-tag-blue text-[10px]">실시간 조율</span>
                      </div>
                      <div className="text-[11px] text-[#2383e2] font-semibold mt-0.5">
                        선택된 일정: {preferredDate} · {preferredTimeSlot}
                      </div>
                    </div>
                  </div>
                  <div className="text-[#787774] p-1">
                    {isCalendarOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </div>

                {isCalendarOpen && (
                  <div className="p-3 bg-white">
                    <ConsultationCalendar
                      selectedDate={preferredDate}
                      selectedTimeSlot={preferredTimeSlot}
                      compact={true}
                      onSelectSchedule={({ date, timeSlot }) => {
                        setPreferredDate(date);
                        setPreferredTimeSlot(timeSlot);
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Optional: Note */}
              <div>
                <label className="block font-medium text-[#787774] mb-1 flex items-center space-x-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>희망하는 이상형 또는 최프로에게 남길 말씀 (선택)</span>
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="예: 대화가 잘 통하고 따뜻한 가치관을 가진 분 희망합니다. 평일 19시 이후 전화 통화가 가장 편합니다."
                  rows={2}
                  className="w-full px-3 py-2 bg-white border border-[#d3d1cb] rounded focus:outline-none focus:border-[#2383e2] text-xs"
                />
              </div>

              {/* Submit & Bottom Close Actions */}
              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-[#2383e2] hover:bg-[#1a73e8] text-white font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-2 text-sm shadow-sm disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>최프로 유선 상담 예약 등록 중...</span>
                    </>
                  ) : (
                    <>
                      <PhoneCall className="w-4 h-4" />
                      <span>{preferredDate} {preferredTimeSlot.split(" ")[0]} 유선 상담 예약 접수</span>
                      <span>➔</span>
                    </>
                  )}
                </button>

                {/* Bottom Close Button (Requested by User) */}
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="w-full py-2.5 border border-[#d3d1cb] hover:bg-[#f7f6f3] text-[#787774] hover:text-[#37352f] text-xs font-semibold rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
                >
                  <X className="w-4 h-4" />
                  <span>창 닫기 (Cancel)</span>
                </button>
              </div>

              <div className="text-[11px] text-[#9b9a97] text-center pt-1">
                🔒 고객님의 소중한 정보는 100% 암호화되며, 지정하신 상담 시간 외에 무분별한 스팸 연락을 드리지 않습니다.
              </div>
            </form>
          </div>
        ) : (
          /* Completion State */
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 bg-[#dbeddb] text-[#1c3829] rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
              ✓
            </div>
            <h3 className="text-lg font-bold text-[#37352f]">
              최프로 1:1 유선 상담 일정이 성공적으로 예약되었습니다!
            </h3>
            <p className="text-xs text-[#787774] leading-relaxed max-w-sm mx-auto">
              <strong>{name}님({gender}, {birthYear}년생, {region})</strong>의 기본 프로필과 상담 예약이 '오늘의 연인' 시스템에 접수되었습니다.
            </p>

            {/* Confirmed Booking Summary Card */}
            <div className="p-4 bg-[#f7f6f3] rounded-xl text-xs text-[#37352f] text-left border border-[#e3e2e0] space-y-2 shadow-2xs">
              <div className="font-bold pb-1.5 border-b border-[#e3e2e0] flex items-center justify-between">
                <span className="flex items-center space-x-1 text-[#2383e2]">
                  <CalendarIcon className="w-3.5 h-3.5" />
                  <span>확정된 상담 예약 일정</span>
                </span>
                <span className="notion-tag notion-tag-green text-[10px]">예약완료</span>
              </div>
              <div className="grid grid-cols-1 gap-1 text-xs">
                <div>• 예약 일시: <strong className="text-[#2383e2] text-sm">{preferredDate} {preferredTimeSlot}</strong></div>
                <div>• 상담 전화: <strong>{phone || "등록된 연락처"}</strong>로 최프로 전담팀이 직접 발신</div>
                <div>• 신청 프로그램: <strong>{interestPlan}</strong></div>
                <div>• 대표 문의: <strong>1688-4398</strong> (일정 변경 및 문의)</div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleResetAndClose}
                className="w-full py-2.5 bg-[#37352f] hover:bg-[#222222] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <span>확인 및 완료</span>
              </button>

              <button
                onClick={handleResetAndClose}
                className="w-full py-2 border border-[#d3d1cb] hover:bg-[#f7f6f3] text-[#787774] text-xs font-medium rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-1"
              >
                <X className="w-3.5 h-3.5" />
                <span>닫기</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
