import React from "react";
import { TabType } from "../types";
import {
  FileText,
  Ticket,
  MessageSquare,
  Scale,
  Users,
  Sparkles,
  PhoneCall,
  PlusCircle,
  ShieldCheck,
} from "lucide-react";

interface HeaderProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  onOpenRegisterModal: () => void;
  totalLeadsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onOpenRegisterModal,
  totalLeadsCount,
}) => {
  const tabs = [
    { id: "home" as TabType, label: "최프로 홈 & 오늘의 연인", icon: "🏛️" },
    { id: "tickets" as TabType, label: "33한 매칭체험권 (5스타 추천)", icon: "🎟️" },
    { id: "chat" as TabType, label: "최프로 1:1 상담실", icon: "💬" },
    { id: "structure" as TabType, label: "결정사 구조적 진실 분석", icon: "⚖️" },
    { id: "leads" as TabType, label: `인입 DB 현황 (${totalLeadsCount})`, icon: "📋" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#e3e2e0] text-[#37352f]">
      {/* Top Banner Notice */}
      <div className="bg-[#f7f6f3] border-b border-[#e3e2e0] px-4 py-1.5 text-xs text-[#787774] flex items-center justify-between">
        <div className="flex items-center space-x-2 truncate">
          <span className="notion-tag notion-tag-yellow font-semibold text-[11px]">HOT 프로모션</span>
          <span className="text-[#37352f] font-medium truncate">
            화제의 <strong>'33한 매칭체험권'</strong> OPEN · 27년 경력 인적DB & 기업컨설팅 베이스 4세대 결정사
          </span>
        </div>
        <div className="flex items-center space-x-3 text-xs shrink-0 pl-2">
          <a
            href="tel:1688-4398"
            className="flex items-center space-x-1 text-[#37352f] hover:text-[#2383e2] font-semibold"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#2383e2]" />
            <span>대표전화 1688-4398</span>
          </a>
        </div>
      </div>

      {/* Main Notion Header Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo / Page Title */}
          <div
            onClick={() => onSelectTab("home")}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <span className="text-xl">💍</span>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-bold text-sm sm:text-base text-[#37352f] group-hover:text-[#2383e2] transition-colors">
                  오늘의 연인
                </span>
                <span className="notion-tag notion-tag-blue text-[10px]">4세대 결정사</span>
              </div>
              <p className="text-[11px] text-[#787774] hidden sm:block">
                결혼이 필요하신 당신, 최프로가 상담해 드립니다
              </p>
            </div>
          </div>

          {/* Right Action CTA */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={onOpenRegisterModal}
              id="btn-header-quick-lead"
              className="px-3.5 py-1.5 bg-[#2383e2] hover:bg-[#1a73e8] text-white rounded text-xs font-bold transition-colors cursor-pointer flex items-center space-x-1.5 shadow-xs"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>간편 매칭 접수 (4개 항목)</span>
            </button>
          </div>
        </div>

        {/* Notion Style Navigation Tabs */}
        <div className="flex space-x-1 overflow-x-auto border-t border-[#f1f1ef] scrollbar-none py-1">
          {tabs.map((t) => {
            const isActive = currentTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onSelectTab(t.id)}
                className={`px-3 py-2 rounded text-xs font-medium whitespace-nowrap transition-colors flex items-center space-x-1.5 cursor-pointer ${
                  isActive
                    ? "bg-[#f1f1ef] text-[#37352f] font-bold border-b-2 border-[#37352f]"
                    : "text-[#787774] hover:bg-[#f7f6f3] hover:text-[#37352f]"
                }`}
              >
                <span>{t.icon}</span>
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
