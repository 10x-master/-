import React, { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  PhoneCall,
  Sparkles,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  Coffee,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

export interface SelectedSchedule {
  date: string;       // e.g. "2026-08-18 (화)"
  timeSlot: string;   // e.g. "19:00 ~ 20:00 (🌙 퇴근 후 야간 상담)"
  dateObj: Date;
}

interface ConsultationCalendarProps {
  selectedDate?: string;
  selectedTimeSlot?: string;
  onSelectSchedule: (schedule: { date: string; timeSlot: string }) => void;
  compact?: boolean;
}

interface DayOption {
  dateObj: Date;
  dateStr: string;      // YYYY-MM-DD
  displayDate: string;  // 2026-08-18 (화)
  dayNumber: number;    // 18
  dayName: string;      // 화
  isToday: boolean;
  isTomorrow: boolean;
  isWeekend: boolean;
  slotsAvailable: number;
}

export const ConsultationCalendar: React.FC<ConsultationCalendarProps> = ({
  selectedDate,
  selectedTimeSlot,
  onSelectSchedule,
  compact = false,
}) => {
  // Generate next 14 available days starting from today (2026-08-16)
  const availableDays: DayOption[] = useMemo(() => {
    const days: DayOption[] = [];
    const baseDate = new Date(2026, 7, 16); // 2026-08-16

    const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

    for (let i = 0; i < 14; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);

      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const dayOfWeek = dayNames[d.getDay()];

      const dateStr = `${year}-${month}-${day}`;
      const displayDate = `${year}-${month}-${day} (${dayOfWeek})`;
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;

      // Available slots mock calculation (deterministic per day)
      const slotsAvailable = isWeekend ? 3 : i === 0 ? 2 : (i % 3 === 0 ? 5 : 4);

      days.push({
        dateObj: d,
        dateStr,
        displayDate,
        dayNumber: d.getDate(),
        dayName: dayOfWeek,
        isToday: i === 0,
        isTomorrow: i === 1,
        isWeekend,
        slotsAvailable,
      });
    }
    return days;
  }, []);

  const [currentDayIndex, setCurrentDayIndex] = useState<number>(() => {
    if (selectedDate) {
      const idx = availableDays.findIndex((d) => d.displayDate === selectedDate || d.dateStr === selectedDate);
      return idx >= 0 ? idx : 1; // Default to tomorrow if not matched
    }
    return 1; // Default to tomorrow
  });

  const activeDay = availableDays[currentDayIndex] || availableDays[1];

  // Time Slots for the active day
  const timeSlots = useMemo(() => {
    const isWeekend = activeDay.isWeekend;

    if (isWeekend) {
      return [
        {
          id: "slot-w1",
          time: "11:00 ~ 12:00",
          label: "주말 브런치 타임 상담",
          category: "weekend" as const,
          isPopular: true,
          isAvailable: true,
        },
        {
          id: "slot-w2",
          time: "14:00 ~ 15:00",
          label: "주말 오후 집중 매칭 브리핑",
          category: "weekend" as const,
          isPopular: false,
          isAvailable: true,
        },
        {
          id: "slot-w3",
          time: "16:00 ~ 17:00",
          label: "주말 프라이빗 1:1 진단",
          category: "weekend" as const,
          isPopular: true,
          isAvailable: activeDay.dayNumber % 2 === 0,
        },
      ];
    }

    return [
      // Daytime Slots
      {
        id: "slot-d1",
        time: "10:30 ~ 11:30",
        label: "오전 심층 분석 세션",
        category: "day" as const,
        isPopular: false,
        isAvailable: true,
      },
      {
        id: "slot-d2",
        time: "11:30 ~ 12:30",
        label: "점심 전 집중 매칭 상담",
        category: "day" as const,
        isPopular: false,
        isAvailable: true,
      },
      {
        id: "slot-d3",
        time: "14:00 ~ 15:00",
        label: "오후 매칭 현황 브리핑",
        category: "day" as const,
        isPopular: false,
        isAvailable: true,
      },
      {
        id: "slot-d4",
        time: "15:30 ~ 16:30",
        label: "오후 1:1 심층 매칭 상담",
        category: "day" as const,
        isPopular: false,
        isAvailable: true,
      },
      {
        id: "slot-d5",
        time: "17:00 ~ 18:00",
        label: "퇴근 전 사전 진단",
        category: "day" as const,
        isPopular: false,
        isAvailable: activeDay.dayNumber % 3 !== 0,
      },
      // Night Slots (Popular for workers)
      {
        id: "slot-n1",
        time: "19:00 ~ 20:00",
        label: "🌙 직장인 퇴근 후 야간 상담",
        category: "night" as const,
        isPopular: true,
        isAvailable: true,
      },
      {
        id: "slot-n2",
        time: "20:00 ~ 21:00",
        label: "🌙 야간 집중 심층 상담",
        category: "night" as const,
        isPopular: true,
        isAvailable: true,
      },
      {
        id: "slot-n3",
        time: "21:00 ~ 22:00",
        label: "🌙 심야 프라이빗 1:1 예약",
        category: "night" as const,
        isPopular: false,
        isAvailable: activeDay.dayNumber % 2 !== 0,
      },
    ];
  }, [activeDay]);

  const handleSelectDay = (index: number) => {
    setCurrentDayIndex(index);
    const day = availableDays[index];
    // Keep timeSlot or auto-select default night slot
    const defaultTime = day.isWeekend ? "14:00 ~ 15:00" : "19:00 ~ 20:00 (🌙 퇴근 후 야간 상담)";
    onSelectSchedule({
      date: day.displayDate,
      timeSlot: selectedTimeSlot || defaultTime,
    });
  };

  const handleSelectSlot = (slot: typeof timeSlots[0]) => {
    if (!slot.isAvailable) return;
    const formattedSlot = `${slot.time} (${slot.label})`;
    onSelectSchedule({
      date: activeDay.displayDate,
      timeSlot: formattedSlot,
    });
  };

  return (
    <div className="bg-white rounded-xl border border-[#e3e2e0] p-4 sm:p-5 space-y-4 shadow-xs">
      {/* Calendar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#e3e2e0] gap-2">
        <div className="flex items-center space-x-2">
          <span className="text-xl">📅</span>
          <div>
            <h3 className="font-bold text-sm sm:text-base text-[#37352f] flex items-center space-x-2">
              <span>최프로 1:1 유선 상담 실시간 예약</span>
              <span className="notion-tag notion-tag-blue text-[10px] font-semibold">
                직통 유선 연결
              </span>
            </h3>
            <p className="text-[11px] text-[#787774]">
              원하시는 날짜와 시간대를 선택하시면 전담팀이 해당 시각에 1:1로 직접 연락드립니다.
            </p>
          </div>
        </div>

        {/* Selected Summary Badge */}
        <div className="bg-blue-50 border border-blue-200/80 px-3 py-1.5 rounded-lg text-right sm:text-right shrink-0">
          <div className="text-[10px] text-[#2383e2] font-bold">선택된 상담 일정</div>
          <div className="text-xs font-black text-[#37352f] truncate max-w-[240px]">
            {selectedDate || activeDay.displayDate}
          </div>
        </div>
      </div>

      {/* Date Selector Carousel / Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[#787774] px-1">
          <span className="font-semibold text-[#37352f] flex items-center space-x-1">
            <CalendarIcon className="w-3.5 h-3.5 text-[#2383e2]" />
            <span>1. 상담 희망 날짜 선택</span>
          </span>
          <span className="text-[11px]">2026년 8월 기준</span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {availableDays.slice(0, 7).map((day, idx) => {
            const isSelected = currentDayIndex === idx;
            const isSun = day.dayName === "일";
            const isSat = day.dayName === "토";

            return (
              <button
                key={day.dateStr}
                type="button"
                onClick={() => handleSelectDay(idx)}
                className={`py-2 px-1 rounded-lg border text-center cursor-pointer transition-all flex flex-col items-center justify-between min-h-[64px] ${
                  isSelected
                    ? "bg-[#2383e2] text-white border-[#2383e2] shadow-sm ring-2 ring-[#2383e2]/30"
                    : "bg-[#fbfbfa] hover:bg-[#f1f1ef] border-[#e3e2e0] text-[#37352f]"
                }`}
              >
                <div className="text-[10px] font-semibold flex items-center space-x-0.5">
                  <span
                    className={
                      isSelected
                        ? "text-white"
                        : isSun
                        ? "text-red-500 font-bold"
                        : isSat
                        ? "text-blue-500 font-bold"
                        : "text-[#787774]"
                    }
                  >
                    {day.dayName}
                  </span>
                  {day.isToday && (
                    <span className={`text-[8px] px-1 rounded ${isSelected ? "bg-white/20 text-white" : "bg-gray-200 text-[#555]"}`}>
                      오늘
                    </span>
                  )}
                  {day.isTomorrow && (
                    <span className={`text-[8px] px-1 rounded ${isSelected ? "bg-white/20 text-white" : "bg-blue-100 text-blue-700"}`}>
                      내일
                    </span>
                  )}
                </div>

                <div className="text-base sm:text-lg font-black my-0.5">
                  {day.dayNumber}
                </div>

                <div
                  className={`text-[9px] truncate w-full ${
                    isSelected ? "text-blue-100 font-medium" : "text-emerald-600 font-medium"
                  }`}
                >
                  {day.slotsAvailable}개 가능
                </div>
              </button>
            );
          })}
        </div>

        {/* Second week row */}
        {!compact && (
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2 pt-1">
            {availableDays.slice(7, 14).map((day, idx) => {
              const realIdx = idx + 7;
              const isSelected = currentDayIndex === realIdx;
              const isSun = day.dayName === "일";
              const isSat = day.dayName === "토";

              return (
                <button
                  key={day.dateStr}
                  type="button"
                  onClick={() => handleSelectDay(realIdx)}
                  className={`py-1.5 px-1 rounded-lg border text-center cursor-pointer transition-all flex flex-col items-center justify-between min-h-[58px] ${
                    isSelected
                      ? "bg-[#2383e2] text-white border-[#2383e2] shadow-sm ring-2 ring-[#2383e2]/30"
                      : "bg-[#fbfbfa] hover:bg-[#f1f1ef] border-[#e3e2e0] text-[#37352f]"
                  }`}
                >
                  <div className="text-[10px] font-semibold">
                    <span
                      className={
                        isSelected
                          ? "text-white"
                          : isSun
                          ? "text-red-500 font-bold"
                          : isSat
                          ? "text-blue-500 font-bold"
                          : "text-[#787774]"
                      }
                    >
                      {day.dayName}
                    </span>
                  </div>

                  <div className="text-sm font-bold my-0.5">
                    {day.dayNumber}
                  </div>

                  <div
                    className={`text-[9px] truncate w-full ${
                      isSelected ? "text-blue-100 font-medium" : "text-[#787774]"
                    }`}
                  >
                    가능
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Time Slots Selector */}
      <div className="space-y-2 pt-2 border-t border-[#f1f1ef]">
        <div className="flex items-center justify-between text-xs px-1">
          <span className="font-semibold text-[#37352f] flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-[#2383e2]" />
            <span>2. 상담 가능 시간대 선택 ({activeDay.displayDate})</span>
          </span>
          <span className="text-[11px] text-[#787774]">통화 소요 약 25~30분</span>
        </div>

        {/* Daytime / Afternoon Group */}
        {!activeDay.isWeekend && (
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-[#787774] flex items-center space-x-1">
              <Sun className="w-3 h-3 text-amber-500" />
              <span>오전 / 오후 시간대 (10:30 ~ 18:00)</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {timeSlots
                .filter((s) => s.category === "day")
                .map((slot) => {
                  const isSelected = selectedTimeSlot?.includes(slot.time);
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={!slot.isAvailable}
                      onClick={() => handleSelectSlot(slot)}
                      className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                        isSelected
                          ? "bg-[#2383e2] text-white border-[#2383e2] shadow-xs"
                          : slot.isAvailable
                          ? "bg-white hover:bg-[#f7f6f3] border-[#d3d1cb] text-[#37352f]"
                          : "bg-[#f1f1ef] text-[#9b9a97] border-transparent cursor-not-allowed line-through"
                      }`}
                    >
                      <div className="font-bold text-xs">{slot.time}</div>
                      <div
                        className={`text-[10px] truncate mt-0.5 ${
                          isSelected ? "text-blue-100" : "text-[#787774]"
                        }`}
                      >
                        {slot.isAvailable ? slot.label : "마감 (예약완료)"}
                      </div>
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        {/* Night / After-Work Group */}
        {!activeDay.isWeekend && (
          <div className="space-y-1.5 pt-2">
            <div className="text-[11px] font-bold text-indigo-700 flex items-center justify-between">
              <span className="flex items-center space-x-1">
                <Moon className="w-3 h-3 text-indigo-500" />
                <span>퇴근 후 / 야간 집중 상담 (직장인 추천 BEST)</span>
              </span>
              <span className="notion-tag notion-tag-purple text-[9px] font-bold">인기 슬롯</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {timeSlots
                .filter((s) => s.category === "night")
                .map((slot) => {
                  const isSelected = selectedTimeSlot?.includes(slot.time);
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={!slot.isAvailable}
                      onClick={() => handleSelectSlot(slot)}
                      className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all relative ${
                        isSelected
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                          : slot.isAvailable
                          ? "bg-indigo-50/40 hover:bg-indigo-50 border-indigo-200 text-[#37352f]"
                          : "bg-[#f1f1ef] text-[#9b9a97] border-transparent cursor-not-allowed line-through"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs">{slot.time}</span>
                        {slot.isPopular && !isSelected && (
                          <span className="text-[9px] bg-amber-100 text-amber-800 font-bold px-1.5 rounded">
                            BEST
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-[10px] truncate mt-0.5 ${
                          isSelected ? "text-indigo-100" : "text-indigo-900/70 font-medium"
                        }`}
                      >
                        {slot.isAvailable ? slot.label : "마감"}
                      </div>
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        {/* Weekend Special Slots */}
        {activeDay.isWeekend && (
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-[#787774] flex items-center space-x-1">
              <Coffee className="w-3 h-3 text-amber-600" />
              <span>주말 프라이빗 타임 (토/일)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {timeSlots.map((slot) => {
                const isSelected = selectedTimeSlot?.includes(slot.time);
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={!slot.isAvailable}
                    onClick={() => handleSelectSlot(slot)}
                    className={`p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                      isSelected
                        ? "bg-[#2383e2] text-white border-[#2383e2] shadow-xs"
                        : slot.isAvailable
                        ? "bg-white hover:bg-[#f7f6f3] border-[#d3d1cb] text-[#37352f]"
                        : "bg-[#f1f1ef] text-[#9b9a97] border-transparent cursor-not-allowed line-through"
                    }`}
                  >
                    <div className="font-bold text-xs">{slot.time}</div>
                    <div
                      className={`text-[10px] truncate mt-0.5 ${
                        isSelected ? "text-blue-100" : "text-[#787774]"
                      }`}
                    >
                      {slot.isAvailable ? slot.label : "마감"}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Consultation Info Callout */}
      <div className="bg-[#f7f6f3] p-3 rounded-lg border border-[#e3e2e0] text-xs space-y-1 text-[#37352f]">
        <div className="font-bold flex items-center space-x-1.5 text-[#2383e2]">
          <PhoneCall className="w-3.5 h-3.5" />
          <span>최프로 1:1 유선 심층 상담 안내</span>
        </div>
        <ul className="text-[11px] text-[#787774] space-y-0.5 list-disc list-inside">
          <li>상담료: <strong>전액 무료 사전 진단</strong> (가입 강요 절대 없음)</li>
          <li>진행 방식: 예약 일시에 맞춰 최프로 직통 또는 전담 수석 디렉터가 전화 발신</li>
          <li>준비 사항: 27년 데이터베이스 대조를 위해 <strong>통화 가능한 연락처</strong>를 기재해주세요.</li>
        </ul>
      </div>
    </div>
  );
};
