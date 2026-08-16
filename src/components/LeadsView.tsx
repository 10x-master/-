import React, { useState, useEffect } from "react";
import { LeadEntry } from "../types";
import {
  Users,
  Search,
  Plus,
  Trash2,
  Download,
  Filter,
  CheckCircle2,
  Calendar as CalendarIcon,
  MapPin,
  User,
  Phone,
  PhoneCall,
  BarChart3,
  RefreshCw,
  Clock,
  Sparkles,
} from "lucide-react";

interface LeadsViewProps {
  onOpenRegisterModal: () => void;
  leads: LeadEntry[];
  onRefreshLeads: () => void;
}

export const LeadsView: React.FC<LeadsViewProps> = ({
  onOpenRegisterModal,
  leads,
  onRefreshLeads,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [genderFilter, setGenderFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [scheduleFilter, setScheduleFilter] = useState<string>("all");
  const [stats, setStats] = useState<any>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [selectedLeadForDetail, setSelectedLeadForDetail] = useState<LeadEntry | null>(null);

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/leads/stats");
      const data = await res.json();
      setStats(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [leads]);

  const handleDeleteLead = async (id: string) => {
    if (!confirm("이 인입 데이터를 삭제하시겠습니까?")) return;
    try {
      await fetch(`/api/leads/${id}`, { method: "DELETE" });
      onRefreshLeads();
    } catch (e) {
      alert("삭제 실패");
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setIsUpdating(true);
    try {
      await fetch(`/api/leads/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      onRefreshLeads();
    } catch (e) {
      alert("상태 변경 실패");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleExportCSV = () => {
    if (!leads.length) {
      alert("내보낼 데이터가 없습니다.");
      return;
    }
    const headers = "ID,이름,성별,생년,만나이,지역,관심상품,연락처,상담예약일,상담예약시간대,메모,접수일시,상태\n";
    const rows = leads
      .map((l) =>
        [
          l.id,
          `"${l.name}"`,
          l.gender,
          l.birthYear,
          2026 - l.birthYear,
          `"${l.region}"`,
          `"${l.interestPlan || ""}"`,
          `"${l.phone || ""}"`,
          `"${l.preferredDate || ""}"`,
          `"${l.preferredTimeSlot || ""}"`,
          `"${(l.note || "").replace(/"/g, '""')}"`,
          `"${l.createdAt}"`,
          l.status,
        ].join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `오늘의연인_인입DB_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
  };

  const scheduledLeadsCount = leads.filter((l) => l.preferredDate).length;

  const filteredLeads = leads.filter((l) => {
    const matchSearch =
      l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.phone || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.preferredDate || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.note || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      String(l.birthYear).includes(searchTerm);

    const matchGender = genderFilter === "all" || l.gender === genderFilter;
    const matchStatus = statusFilter === "all" || l.status === statusFilter;
    const matchSchedule =
      scheduleFilter === "all"
        ? true
        : scheduleFilter === "scheduled"
        ? !!l.preferredDate
        : !l.preferredDate;

    return matchSearch && matchGender && matchStatus && matchSchedule;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6 bg-white text-[#37352f]">
      {/* Notion Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#e3e2e0] gap-4">
        <div className="space-y-1">
          <div className="text-4xl">📋</div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-[#37352f]">
              실시간 인입 DB & 1:1 유선 상담 예약 현황
            </h1>
            <span className="notion-tag notion-tag-blue font-bold">
              총 {leads.length}명 인입
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#787774]">
            4대 핵심 정보(이름, 성별, 생년, 지역)와 <strong>1:1 유선 상담 조율 일정</strong>을 한눈에 관리합니다.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={handleExportCSV}
            className="px-3 py-2 border border-[#d3d1cb] hover:bg-[#f7f6f3] text-[#37352f] rounded text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV 내보내기</span>
          </button>
          <button
            onClick={onOpenRegisterModal}
            className="px-3.5 py-2 bg-[#2383e2] hover:bg-[#1a73e8] text-white rounded text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>신규 DB 수기 등록</span>
          </button>
        </div>
      </div>

      {/* Notion Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 bg-[#f7f6f3] rounded-lg border border-[#e3e2e0]">
            <div className="text-[11px] font-semibold text-[#787774]">총 등록 인원</div>
            <div className="text-xl font-bold text-[#37352f] mt-1">{stats.total}명</div>
            <div className="text-[10px] text-[#787774] mt-0.5">매칭 풀 활성</div>
          </div>
          <div className="p-4 bg-blue-50/60 rounded-lg border border-blue-200">
            <div className="text-[11px] font-semibold text-[#2383e2] flex items-center space-x-1">
              <PhoneCall className="w-3 h-3" />
              <span>유선 상담 예약</span>
            </div>
            <div className="text-xl font-bold text-[#2383e2] mt-1">
              {scheduledLeadsCount}건
            </div>
            <div className="text-[10px] text-blue-700/80 mt-0.5">달력 시간대 지정 완료</div>
          </div>
          <div className="p-4 bg-[#f7f6f3] rounded-lg border border-[#e3e2e0]">
            <div className="text-[11px] font-semibold text-[#787774]">성별 비율</div>
            <div className="text-lg font-bold text-[#37352f] mt-1">
              남 {stats.genderRatio.malePercent}% : 여 {stats.genderRatio.femalePercent}%
            </div>
            <div className="text-[10px] text-[#787774] mt-0.5">
              남 {stats.genderRatio.male}명 / 여 {stats.genderRatio.female}명
            </div>
          </div>
          <div className="p-4 bg-[#f7f6f3] rounded-lg border border-[#e3e2e0]">
            <div className="text-[11px] font-semibold text-[#787774]">최다 선호 상품</div>
            <div className="text-sm font-bold text-[#2383e2] mt-1 truncate">
              5스타 (110만원)
            </div>
            <div className="text-[10px] text-[#787774] mt-0.5">파이브스타 추천 1위</div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#787774]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="이름, 지역(예: 강남), 연락처, 예약일(예: 08-18) 검색..."
            className="w-full pl-9 pr-3 py-1.5 bg-white border border-[#d3d1cb] rounded text-xs focus:outline-none focus:border-[#2383e2]"
          />
        </div>

        <div className="flex items-center space-x-2 flex-wrap sm:flex-nowrap gap-y-1">
          {/* Schedule Filter */}
          <select
            value={scheduleFilter}
            onChange={(e) => setScheduleFilter(e.target.value)}
            className="bg-white border border-[#d3d1cb] rounded px-2.5 py-1.5 text-xs text-[#37352f]"
          >
            <option value="all">상담 예약: 전체</option>
            <option value="scheduled">📞 유선 상담 예약자만</option>
            <option value="unscheduled">미예약자만</option>
          </select>

          {/* Gender Filter */}
          <select
            value={genderFilter}
            onChange={(e) => setGenderFilter(e.target.value)}
            className="bg-white border border-[#d3d1cb] rounded px-2.5 py-1.5 text-xs text-[#37352f]"
          >
            <option value="all">성별: 전체</option>
            <option value="남성">남성만</option>
            <option value="여성">여성만</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-[#d3d1cb] rounded px-2.5 py-1.5 text-xs text-[#37352f]"
          >
            <option value="all">상태: 전체</option>
            <option value="신규접수">신규접수</option>
            <option value="상담대기">상담대기</option>
            <option value="매칭진행중">매칭진행중</option>
            <option value="성혼완료">성혼완료</option>
          </select>

          <button
            onClick={onRefreshLeads}
            className="p-1.5 text-[#787774] hover:text-[#37352f] rounded hover:bg-[#f1f1ef] transition-colors cursor-pointer"
            title="새로고침"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Leads Table (Notion Database Table View) */}
      <div className="border border-[#e3e2e0] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-[#f7f6f3] border-b border-[#e3e2e0] text-[#787774]">
                <th className="p-3 font-semibold">1. 이름</th>
                <th className="p-3 font-semibold">2. 성별</th>
                <th className="p-3 font-semibold">3. 생년 (나이)</th>
                <th className="p-3 font-semibold">4. 활동/거주 지역</th>
                <th className="p-3 font-semibold">📞 1:1 유선 상담 예약 일시</th>
                <th className="p-3 font-semibold">신청 프로그램</th>
                <th className="p-3 font-semibold">상태 변경</th>
                <th className="p-3 font-semibold text-right">관리</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3e2e0]">
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead) => {
                  const age = 2026 - lead.birthYear;
                  return (
                    <tr key={lead.id} className="hover:bg-[#fbfbfa] transition-colors">
                      {/* 1. Name */}
                      <td className="p-3 font-bold text-[#37352f]">
                        <div className="flex items-center space-x-1.5">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              lead.gender === "남성" ? "bg-blue-500" : "bg-rose-500"
                            }`}
                          />
                          <span className="font-bold">{lead.name}</span>
                        </div>
                        {lead.phone && (
                          <div className="text-[10px] text-[#787774] font-normal flex items-center space-x-1 mt-0.5">
                            <Phone className="w-2.5 h-2.5" />
                            <span>{lead.phone}</span>
                          </div>
                        )}
                      </td>

                      {/* 2. Gender */}
                      <td className="p-3">
                        <span
                          className={`notion-tag ${
                            lead.gender === "남성" ? "notion-tag-blue" : "notion-tag-red"
                          }`}
                        >
                          {lead.gender}
                        </span>
                      </td>

                      {/* 3. Birth Year */}
                      <td className="p-3 font-medium">
                        {lead.birthYear}년생
                        <span className="text-[#787774] text-[11px] ml-1">
                          (만 {age}세)
                        </span>
                      </td>

                      {/* 4. Region */}
                      <td className="p-3 font-medium text-[#37352f]">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3 text-[#787774]" />
                          <span>{lead.region}</span>
                        </span>
                      </td>

                      {/* Consultation Schedule */}
                      <td className="p-3">
                        {lead.preferredDate ? (
                          <div className="space-y-0.5">
                            <div className="font-bold text-xs text-[#2383e2] flex items-center space-x-1">
                              <CalendarIcon className="w-3 h-3 text-[#2383e2]" />
                              <span>{lead.preferredDate}</span>
                            </div>
                            <div className="text-[10px] text-[#37352f] flex items-center space-x-1">
                              <Clock className="w-2.5 h-2.5 text-[#787774]" />
                              <span className="truncate max-w-[140px]">
                                {lead.preferredTimeSlot || "시간 미지정"}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-[#9b9a97] text-[11px]">일정 미지정</span>
                        )}
                      </td>

                      {/* Interest Plan */}
                      <td className="p-3">
                        <span className="notion-tag notion-tag-gray text-[11px] font-medium truncate max-w-[140px] inline-block">
                          {lead.interestPlan || "미정"}
                        </span>
                        {lead.note && (
                          <div className="text-[10px] text-[#787774] truncate max-w-[140px] italic mt-0.5">
                            "{lead.note}"
                          </div>
                        )}
                      </td>

                      {/* Status Dropdown */}
                      <td className="p-3">
                        <select
                          value={lead.status}
                          onChange={(e) => handleUpdateStatus(lead.id, e.target.value)}
                          className={`text-[11px] font-semibold rounded px-2 py-1 border cursor-pointer ${
                            lead.status === "신규접수"
                              ? "bg-amber-50 text-amber-800 border-amber-200"
                              : lead.status === "상담대기"
                              ? "bg-purple-50 text-purple-800 border-purple-200"
                              : lead.status === "매칭진행중"
                              ? "bg-blue-50 text-blue-800 border-blue-200"
                              : lead.status === "성혼완료"
                              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                              : "bg-gray-50 text-gray-800 border-gray-200"
                          }`}
                        >
                          <option value="신규접수">신규접수</option>
                          <option value="상담대기">상담대기</option>
                          <option value="매칭진행중">매칭진행중</option>
                          <option value="성혼완료">성혼완료</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDeleteLead(lead.id)}
                          className="p-1 text-[#9b9a97] hover:text-[#eb5757] rounded hover:bg-[#ffe2dd] transition-colors cursor-pointer"
                          title="삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-xs text-[#787774]">
                    조건에 일치하는 인입 DB 데이터가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
