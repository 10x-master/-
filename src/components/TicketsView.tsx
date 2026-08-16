import React, { useState } from "react";
import { TICKET_PRODUCTS } from "../data/ticketProducts";
import { TicketProduct } from "../types";
import {
  Ticket,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  PhoneCall,
  ShieldCheck,
  Star,
  Users,
  Calendar,
  Gift,
} from "lucide-react";

interface TicketsViewProps {
  onOpenRegisterModal: (defaultPlan?: string) => void;
}

export const TicketsView: React.FC<TicketsViewProps> = ({ onOpenRegisterModal }) => {
  const [selectedProduct, setSelectedProduct] = useState<TicketProduct>(
    TICKET_PRODUCTS.find((p) => p.id === "5star")!
  );
  const [activeTicketTab, setActiveTicketTab] = useState<"5star" | "2star" | "1star">("5star");

  const currentProduct = TICKET_PRODUCTS.find((p) => p.id === activeTicketTab)!;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-white text-[#37352f]">
      {/* Notion Page Header */}
      <div className="space-y-3 pb-6 border-b border-[#e3e2e0]">
        <div className="text-4xl sm:text-5xl">🎟️</div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="notion-tag notion-tag-yellow font-bold">공식 프로모션</span>
          <span className="notion-tag notion-tag-blue font-bold">1스타 · 2스타 · 5스타</span>
          <span className="notion-tag notion-tag-green font-bold">성공보수 330만원 별도</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#37352f] tracking-tight">
          '오늘의 연인' 33한 매칭체험권 공식 센터
        </h1>
        <p className="text-sm sm:text-base text-[#787774] leading-relaxed">
          수백만 원대 회원권 계약 전, <strong>최프로의 27년 데이터베이스와 전문 매칭력</strong>을 
          합리적인 비용으로 직접 경험해보실 수 있는 한정 특가 매칭체험권입니다.
        </p>
      </div>

      {/* Ticket Selector Tabs */}
      <div className="flex border-b border-[#e3e2e0] space-x-2">
        {TICKET_PRODUCTS.map((prod) => {
          const isActive = activeTicketTab === prod.id;
          return (
            <button
              key={prod.id}
              onClick={() => setActiveTicketTab(prod.id)}
              className={`pb-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold transition-all cursor-pointer relative ${
                isActive
                  ? "text-[#2383e2] border-b-2 border-[#2383e2]"
                  : "text-[#787774] hover:text-[#37352f]"
              }`}
            >
              <div className="flex items-center space-x-1.5">
                <span>{prod.stars === 5 ? "⭐⭐⭐⭐⭐" : prod.stars === 2 ? "⭐⭐" : "⭐"}</span>
                <span>{prod.name}</span>
                {prod.isRecommended && (
                  <span className="bg-[#2383e2] text-white text-[9px] px-1.5 py-0.2 rounded font-bold">
                    추천
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* VIRTUAL TICKET PASS CARD (Inspired by the attached ticket images) */}
      <div className="relative rounded-2xl p-6 sm:p-8 bg-linear-to-br from-[#1e293b] via-[#0f172a] to-[#020617] text-white shadow-xl overflow-hidden border border-slate-700">
        {/* Ambient watermark pattern */}
        <div className="absolute right-4 bottom-4 text-slate-800 text-8xl font-serif font-black select-none pointer-events-none opacity-20">
          TODAY'S LOVER
        </div>

        <div className="relative z-10 space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-700/60 pb-4 gap-2">
            <div>
              <div className="text-[11px] uppercase tracking-widest text-blue-400 font-semibold">
                TODAY'S LOVER · OFFICIAL MATCHING PASS
              </div>
              <div className="text-xl sm:text-2xl font-black mt-0.5 tracking-tight flex items-center space-x-2">
                <span>{currentProduct.name}</span>
                {currentProduct.isRecommended && (
                  <span className="bg-amber-400 text-slate-950 text-xs px-2 py-0.5 rounded font-black">
                    BEST
                  </span>
                )}
              </div>
            </div>
            <div className="text-right sm:text-right">
              <div className="text-xs text-slate-400">정가 체험 금액</div>
              <div className="text-2xl sm:text-3xl font-black text-amber-300">
                {currentProduct.price}
              </div>
            </div>
          </div>

          {/* Core Ticket Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-900/40 border border-blue-700/50 rounded-full text-xs text-blue-200">
                <Ticket className="w-3.5 h-3.5" />
                <span>구성: <strong>{currentProduct.meetingSummary}</strong></span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {currentProduct.description}
              </p>
              <div className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>체감 단가: {currentProduct.unitPriceComparison}</span>
              </div>
            </div>

            {/* Ticket Key Highlights */}
            <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 space-y-2 text-xs">
              <div className="font-bold text-slate-200 flex items-center space-x-1 mb-1">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>체험권 핵심 혜택</span>
              </div>
              {currentProduct.benefits.map((b, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-slate-300">
                  <span className="text-blue-400 shrink-0 font-bold">✓</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ticket Footer Bar */}
          <div className="pt-4 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-[11px] text-slate-400 space-y-0.5 text-center sm:text-left">
              <div>• 유효기간: 구매일로부터 1년 | 양도 불가 | 온/오프라인 거래 불가</div>
              <div className="text-amber-300 font-medium">
                • 성혼 시 성공보수 330만원 별도 납입 (정직한 성혼 매칭 시스템)
              </div>
            </div>
            <button
              onClick={() => onOpenRegisterModal(currentProduct.name)}
              className="w-full sm:w-auto px-6 py-3 bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold rounded-lg transition-all shadow-lg cursor-pointer flex items-center justify-center space-x-2 shrink-0"
            >
              <span>{currentProduct.name} 신청 접수하기</span>
              <span>➔</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3 TIERS COMPARISON TABLE */}
      <div className="space-y-4 pt-4">
        <h2 className="text-lg font-bold text-[#37352f] flex items-center space-x-2">
          <span>📊</span>
          <span>체험권 3종 상세 비교표</span>
        </h2>

        <div className="overflow-x-auto border border-[#e3e2e0] rounded-xl">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-[#f7f6f3] border-b border-[#e3e2e0] text-[#787774]">
                <th className="p-3.5 font-semibold">구분</th>
                <th className="p-3.5 font-semibold">1스타 (33만원)</th>
                <th className="p-3.5 font-semibold">2스타 (55만원)</th>
                <th className="p-3.5 font-bold text-[#2383e2] bg-blue-50/50">
                  ★ 5스타 (110만원) ★
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e3e2e0]">
              <tr>
                <td className="p-3.5 font-semibold bg-[#fbfbfa]">1:1 맞춤 소개팅</td>
                <td className="p-3.5">1회</td>
                <td className="p-3.5">2회</td>
                <td className="p-3.5 font-bold text-[#2383e2] bg-blue-50/20">5회 (전담 감수)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold bg-[#fbfbfa]">로테이션 파티 초대</td>
                <td className="p-3.5 text-[#9b9a97]">-</td>
                <td className="p-3.5 text-[#9b9a97]">-</td>
                <td className="p-3.5 font-bold text-amber-600 bg-blue-50/20">
                  🎉 1회 무료 초대 (10~20명 만남)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold bg-[#fbfbfa]">1회당 환산 단가</td>
                <td className="p-3.5">33만 원</td>
                <td className="p-3.5">27.5만 원</td>
                <td className="p-3.5 font-bold text-[#2383e2] bg-blue-50/20">
                  약 18.3만 원 (최고 가성비)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold bg-[#fbfbfa]">성혼 사례비</td>
                <td className="p-3.5">성혼 시 330만원</td>
                <td className="p-3.5">성혼 시 330만원</td>
                <td className="p-3.5 font-semibold bg-blue-50/20">성혼 시 330만원 (동일)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold bg-[#fbfbfa]">추천 대상</td>
                <td className="p-3.5 text-[#787774]">가볍게 1회 체험하고 싶은 분</td>
                <td className="p-3.5 text-[#787774]">2회 연속 만남으로 신중히 볼 분</td>
                <td className="p-3.5 font-bold text-[#37352f] bg-blue-50/20">
                  확실한 성혼을 원하는 진성 회원 (적극 추천)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold bg-[#fbfbfa]">신청 바로가기</td>
                <td className="p-3.5">
                  <button
                    onClick={() => onOpenRegisterModal("오늘의 연인 1스타 (33만원)")}
                    className="px-3 py-1 bg-[#f1f1ef] hover:bg-[#e3e2e0] rounded text-[11px] font-semibold cursor-pointer"
                  >
                    1스타 접수
                  </button>
                </td>
                <td className="p-3.5">
                  <button
                    onClick={() => onOpenRegisterModal("오늘의 연인 2스타 (55만원)")}
                    className="px-3 py-1 bg-[#f1f1ef] hover:bg-[#e3e2e0] rounded text-[11px] font-semibold cursor-pointer"
                  >
                    2스타 접수
                  </button>
                </td>
                <td className="p-3.5 bg-blue-50/20">
                  <button
                    onClick={() => onOpenRegisterModal("오늘의 연인 5스타 (110만원 - 강력 추천)")}
                    className="px-3 py-1 bg-[#2383e2] hover:bg-[#1a73e8] text-white rounded text-[11px] font-bold cursor-pointer"
                  >
                    5스타 접수하기 ➔
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Official Terms & Notice (from the ticket images) */}
      <div className="notion-callout border border-[#e3e2e0]">
        <span className="text-base">📄</span>
        <div className="text-xs space-y-1.5 text-[#37352f]">
          <strong className="font-bold block text-sm">33한 매칭체험권 이용 안내 및 규정</strong>
          <ol className="list-decimal list-inside space-y-1 text-[#787774]">
            <li>체험권 유효기간은 <strong>구매일로부터 1년</strong>입니다.</li>
            <li>타인에게 양도는 불가합니다.</li>
            <li>오늘의 연인에게만 사용 권한이 있으므로 온, 오프라인에서 거래할 수 없습니다.</li>
            <li>
              <strong>결혼날 확정 후 일주일 내 성공보수 330만원 별도로 납입해야 합니다.</strong>
              (진짜 결혼할 분들만 모이기 위한 신뢰의 핵심 조항입니다.)
            </li>
            <li>
              매칭폼 작성 및 신원 인증 후 첫 프로그램 소개까지 1~2주 소요되며 매칭의 난이도에 따라 더 소요될 수 있습니다.
            </li>
            <li>체험권 구매 후 전문 상담사(최프로 전담팀)가 1:1로 연락을 드립니다.</li>
            <li>본 상품권은 현금과 교환되지 않습니다.</li>
            <li>특가 상품으로 공정거래위원회 환불 약관에 적용이 안 되며 환불 불가합니다.</li>
            <li>
              이용 중 문의사항은 <strong>대표번호 1688-4398</strong>을 통해 언제든지 친절하게 안내해드립니다.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};
