/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { TabType, LeadEntry } from "./types";
import { Header } from "./components/Header";
import { HomeView } from "./components/HomeView";
import { TicketsView } from "./components/TicketsView";
import { ChatView } from "./components/ChatView";
import { StructureView } from "./components/StructureView";
import { LeadsView } from "./components/LeadsView";
import { LeadRegisterModal } from "./components/LeadRegisterModal";
import { PhoneCall, ShieldCheck, Heart } from "lucide-react";

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>("home");
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedPlanForModal, setSelectedPlanForModal] = useState("오늘의 연인 5스타 (110만원 - 강력 추천)");
  const [selectedScheduleForModal, setSelectedScheduleForModal] = useState<{ date?: string; timeSlot?: string } | undefined>(undefined);
  const [leads, setLeads] = useState<LeadEntry[]>([]);

  // Fetch Leads on mount
  const fetchLeads = async () => {
    try {
      const res = await fetch("/api/leads");
      const data = await res.json();
      if (data.leads) {
        setLeads(data.leads);
      }
    } catch (e) {
      console.error("Failed to fetch leads", e);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleOpenRegisterModal = (
    defaultPlan?: string,
    schedule?: { date?: string; timeSlot?: string }
  ) => {
    setSelectedPlanForModal(defaultPlan || "오늘의 연인 5스타 (110만원 - 강력 추천)");
    if (schedule) {
      setSelectedScheduleForModal(schedule);
    } else {
      setSelectedScheduleForModal(undefined);
    }
    setIsRegisterModalOpen(true);
  };

  const handleLeadRegistered = (newLead: LeadEntry) => {
    setLeads((prev) => [newLead, ...prev]);
  };

  return (
    <div className="min-h-screen bg-white text-[#37352f] flex flex-col font-sans selection:bg-[#d3e5ef] selection:text-[#183347]">
      {/* Notion Style Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenRegisterModal={() => handleOpenRegisterModal()}
        totalLeadsCount={leads.length}
      />

      {/* Main Tab Content */}
      <main className="flex-1 pb-16">
        {currentTab === "home" && (
          <HomeView
            onOpenTickets={() => setCurrentTab("tickets")}
            onOpenChat={() => setCurrentTab("chat")}
            onOpenStructure={() => setCurrentTab("structure")}
            onOpenRegisterModal={handleOpenRegisterModal}
          />
        )}

        {currentTab === "tickets" && (
          <TicketsView onOpenRegisterModal={handleOpenRegisterModal} />
        )}

        {currentTab === "chat" && (
          <ChatView onOpenRegisterModal={handleOpenRegisterModal} />
        )}

        {currentTab === "structure" && (
          <StructureView
            onOpenTickets={() => setCurrentTab("tickets")}
            onOpenRegisterModal={handleOpenRegisterModal}
          />
        )}

        {currentTab === "leads" && (
          <LeadsView
            onOpenRegisterModal={() => handleOpenRegisterModal()}
            leads={leads}
            onRefreshLeads={fetchLeads}
          />
        )}
      </main>

      {/* Notion Minimalist Footer */}
      <footer className="bg-white border-t border-[#e3e2e0] py-8 text-xs text-[#787774]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-[#37352f]">오늘의 연인</span>
                <span className="notion-tag notion-tag-blue text-[10px]">4세대 결혼정보회사</span>
              </div>
              <p className="text-[11px]">
                대표 상담 디렉터: 최프로 (27년 경력 인적DB & 기업컨설팅 기반)
              </p>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <span className="font-semibold text-[#37352f]">직통 고객센터:</span>
              <a
                href="tel:1688-4398"
                className="font-bold text-[#2383e2] hover:underline"
              >
                1688-4398
              </a>
            </div>
          </div>

          <div className="pt-3 border-t border-[#f1f1ef] text-[11px] leading-relaxed text-[#9b9a97] space-y-1">
            <p>
              • 33한 매칭체험권 유효기간은 구매일로부터 1년이며, 성혼 확정 시 성공보수 330만원이 별도 청구됩니다.
            </p>
            <p>
              • 27년 데이터베이스를 바탕으로 진정성 있는 1:1 소개팅 및 프라이빗 로테이션 파티를 운영합니다.
            </p>
            <p className="text-[#787774]">
              © 2026 오늘의 연인. All rights reserved. 결혼이 필요하신 당신, 최프로가 함께합니다.
            </p>
          </div>
        </div>
      </footer>

      {/* 4-Field Lead Inflow Registration Modal */}
      <LeadRegisterModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        defaultPlan={selectedPlanForModal}
        initialSchedule={selectedScheduleForModal}
        onSuccess={handleLeadRegistered}
      />
    </div>
  );
}
