import React, { useState } from "react";
import {
  SUCCESS_STORIES,
  SUCCESS_METRICS,
  SuccessStory,
} from "../data/successStories";
import {
  Heart,
  Award,
  Clock,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  MapPin,
  Briefcase,
  Users,
  ShieldCheck,
  Calendar,
  Ticket,
} from "lucide-react";

interface SuccessStoriesSectionProps {
  onOpenRegisterModal: (defaultPlan?: string) => void;
}

export const SuccessStoriesSection: React.FC<SuccessStoriesSectionProps> = ({
  onOpenRegisterModal,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedStoryId, setExpandedStoryId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedStoryId((prev) => (prev === id ? null : id));
  };

  const filteredStories = SUCCESS_STORIES.filter((story) => {
    if (activeCategory === "all") return true;
    if (activeCategory === "5star") return story.category === "5star" || story.tags.includes("5스타");
    if (activeCategory === "party") return story.category === "party" || story.tags.includes("로테이션파티");
    if (activeCategory === "fast") return story.category === "fast" || story.meetingCount.includes("1회");
    if (activeCategory === "professional")
      return (
        story.category === "professional" ||
        story.coupleInfo.male.job.includes("연구원") ||
        story.coupleInfo.male.job.includes("회계사") ||
        story.coupleInfo.female.job.includes("약사") ||
        story.coupleInfo.female.job.includes("교사")
      );
    return true;
  });

  return (
    <section className="space-y-6 pt-2">
      {/* Section Header */}
      <div className="border-b border-[#e3e2e0] pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-2xl">💍</span>
              <span className="notion-tag notion-tag-blue font-bold">27년 데이터 검증</span>
              <span className="notion-tag notion-tag-green font-bold">성혼사례비 후불 신뢰</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#37352f] mt-1.5 tracking-tight">
              최프로의 성혼 성공 사례 리포트 (실제 익명 데이터)
            </h2>
            <p className="text-xs sm:text-sm text-[#787774] mt-1 leading-relaxed">
              가입비만 받고 방치하는 결정사와 다릅니다. 
              <strong> 27년간 축적된 인적 DB와 기업 컨설팅 분석 기법</strong>으로 성사된 
              실제 커플들의 성혼 데이터와 핵심 매칭 포인트를 공개합니다.
            </p>
          </div>
        </div>

        {/* Data-driven Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
          <div className="p-3.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-xl text-center">
            <div className="text-[11px] font-semibold text-[#787774] flex items-center justify-center space-x-1">
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>누적 성혼 커플</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#37352f] mt-1">
              {SUCCESS_METRICS.cumulativeCouples}
            </div>
            <div className="text-[10px] text-[#787774] mt-0.5">27년 네트워크 총계</div>
          </div>

          <div className="p-3.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-xl text-center">
            <div className="text-[11px] font-semibold text-[#787774] flex items-center justify-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-blue-500" />
              <span>교제 돌입 평균 만남</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-[#2383e2] mt-1">
              {SUCCESS_METRICS.avgMeetingToDating}
            </div>
            <div className="text-[10px] text-[#787774] mt-0.5">1~2회차 집중 매칭</div>
          </div>

          <div className="p-3.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-xl text-center">
            <div className="text-[11px] font-semibold text-[#787774] flex items-center justify-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>5스타 1년 내 성혼율</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-amber-600 mt-1">
              {SUCCESS_METRICS.fiveStarSuccessRate}
            </div>
            <div className="text-[10px] text-[#787774] mt-0.5">파티 1회 결합 효과</div>
          </div>

          <div className="p-3.5 bg-[#f7f6f3] border border-[#e3e2e0] rounded-xl text-center">
            <div className="text-[11px] font-semibold text-[#787774] flex items-center justify-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>성혼비 후불 만족도</span>
            </div>
            <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-1">
              {SUCCESS_METRICS.trustSatisfaction}
            </div>
            <div className="text-[10px] text-[#787774] mt-0.5">성공 시 330만 별도</div>
          </div>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
            activeCategory === "all"
              ? "bg-[#37352f] text-white"
              : "bg-[#f1f1ef] text-[#787774] hover:text-[#37352f]"
          }`}
        >
          전체 사례 ({SUCCESS_STORIES.length})
        </button>
        <button
          onClick={() => setActiveCategory("5star")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
            activeCategory === "5star"
              ? "bg-[#2383e2] text-white"
              : "bg-[#f1f1ef] text-[#787774] hover:text-[#37352f]"
          }`}
        >
          ⭐ 5스타 패키지 성혼
        </button>
        <button
          onClick={() => setActiveCategory("fast")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
            activeCategory === "fast"
              ? "bg-[#2383e2] text-white"
              : "bg-[#f1f1ef] text-[#787774] hover:text-[#37352f]"
          }`}
        >
          ⚡ 1~2회차 초단기 성혼
        </button>
        <button
          onClick={() => setActiveCategory("party")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
            activeCategory === "party"
              ? "bg-[#2383e2] text-white"
              : "bg-[#f1f1ef] text-[#787774] hover:text-[#37352f]"
          }`}
        >
          🎉 로테이션 파티 매칭
        </button>
        <button
          onClick={() => setActiveCategory("professional")}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
            activeCategory === "professional"
              ? "bg-[#2383e2] text-white"
              : "bg-[#f1f1ef] text-[#787774] hover:text-[#37352f]"
          }`}
        >
          💼 전문직 / 공기업 / 대기업
        </button>
      </div>

      {/* Success Story Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredStories.map((story) => {
          const isExpanded = expandedStoryId === story.id;
          return (
            <div
              key={story.id}
              className="bg-white border border-[#e3e2e0] rounded-xl p-5 hover:border-[#2383e2] transition-all shadow-xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Top Badge & Header */}
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                  <div className="flex items-center space-x-1.5">
                    <span className="notion-tag notion-tag-blue font-bold text-[10px]">
                      {story.productUsed}
                    </span>
                    <span className="notion-tag notion-tag-green font-semibold text-[10px]">
                      {story.marriageDate}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    성혼보수 330만 납입완료
                  </span>
                </div>

                <h3 className="font-bold text-sm sm:text-base text-[#37352f] leading-snug">
                  "{story.title}"
                </h3>

                {/* Couple Profile Info Row */}
                <div className="bg-[#f7f6f3] p-3 rounded-lg border border-[#e3e2e0] text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-[#37352f]">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[10px]">
                        남
                      </span>
                      <span className="font-bold">{story.coupleInfo.male.job}</span>
                      <span className="text-[#787774]">({story.coupleInfo.male.age})</span>
                    </div>
                    <span className="text-[11px] text-[#787774] flex items-center space-x-0.5">
                      <MapPin className="w-3 h-3 text-[#9b9a97]" />
                      <span>{story.coupleInfo.male.region}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[#37352f] pt-1 border-t border-[#e8e7e4]">
                    <div className="flex items-center space-x-1.5">
                      <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 font-bold flex items-center justify-center text-[10px]">
                        여
                      </span>
                      <span className="font-bold">{story.coupleInfo.female.job}</span>
                      <span className="text-[#787774]">({story.coupleInfo.female.age})</span>
                    </div>
                    <span className="text-[11px] text-[#787774] flex items-center space-x-0.5">
                      <MapPin className="w-3 h-3 text-[#9b9a97]" />
                      <span>{story.coupleInfo.female.region}</span>
                    </span>
                  </div>
                </div>

                {/* Meeting Stats Mini Bar */}
                <div className="flex items-center justify-between text-[11px] text-[#787774] px-1">
                  <div>
                    만남 횟수: <strong className="text-[#37352f]">{story.meetingCount}</strong>
                  </div>
                  <div>
                    소요 기간: <strong className="text-[#2383e2]">{story.datingDuration}</strong>
                  </div>
                </div>

                {/* Key Matching Analysis Point by Pro Choi */}
                <div className="p-2.5 bg-blue-50/70 border border-blue-200/80 rounded-lg text-xs space-y-1">
                  <div className="font-bold text-[#2383e2] flex items-center space-x-1 text-[11px]">
                    <Sparkles className="w-3 h-3 text-[#2383e2]" />
                    <span>최프로의 27년 데이터 매칭 포인트</span>
                  </div>
                  <p className="text-[#37352f] text-[11.5px] leading-relaxed">
                    {story.keyMatchingPoint}
                  </p>
                </div>

                {/* Review Quote */}
                <div className="text-xs text-[#37352f] italic border-l-2 border-[#2383e2] pl-3 py-1 bg-[#fbfbfa]">
                  "{story.reviewQuote}"
                </div>

                {/* Detailed Review (Collapsible) */}
                {isExpanded && (
                  <div className="p-3 bg-[#f7f6f3] rounded-lg border border-[#e3e2e0] text-xs text-[#37352f] leading-relaxed space-y-2 animate-fade-in">
                    <div className="font-bold text-[11px] text-[#787774]">
                      📝 성혼 회원 상세 수기 (전문)
                    </div>
                    <p className="text-[#555] whitespace-pre-line">
                      {story.detailedReview}
                    </p>
                  </div>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="pt-2 border-t border-[#f1f1ef] space-y-2">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => toggleExpand(story.id)}
                    className="text-xs text-[#787774] hover:text-[#37352f] flex items-center space-x-1 font-medium cursor-pointer"
                  >
                    <span>{isExpanded ? "후기 접기" : "상세 성혼 수기 읽기"}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  <div className="flex flex-wrap gap-1">
                    {story.tags.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="text-[10px] text-[#9b9a97]">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onOpenRegisterModal(story.productPlanName)}
                  className="w-full py-2 bg-[#f7f6f3] hover:bg-[#2383e2] hover:text-white text-[#37352f] text-xs font-bold rounded-lg border border-[#d3d1cb] hover:border-[#2383e2] transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-2xs"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  <span>이 사례처럼 매칭 신청하기 ({story.productUsed.split(" ")[2] || "5스타"}) ➔</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
