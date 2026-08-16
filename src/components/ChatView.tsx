import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import {
  Send,
  Trash2,
  Sparkles,
  User,
  ShieldCheck,
  PhoneCall,
  Ticket,
  ChevronRight,
  Info,
} from "lucide-react";

interface ChatViewProps {
  onOpenRegisterModal: (defaultPlan?: string, schedule?: { date?: string; timeSlot?: string }) => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ onOpenRegisterModal }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `반갑습니다. '오늘의 연인' 수석 총괄 디렉터 **최프로**입니다.\n\n27년간 수만 명의 인적 데이터베이스를 구축하고 기업 컨설팅을 해오며, 기존 결혼정보회사들의 불합리한 횟수 차감 구조와 왜곡된 영업 방식에 안타까움을 많이 느꼈습니다.\n\n결혼이 필요하신 당신에게 허례허식 없는 **현실적인 결혼 전략, 이상형 분석, 그리고 '오늘의 연인 4세대 매칭 시스템'**에 대해 진솔하게 상담해 드리겠습니다. 어떤 고민이든 편안하게 말씀해주세요.`,
      timestamp: new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // User quick context
  const [userName, setUserName] = useState("");
  const [userGender, setUserGender] = useState<"남성" | "여성">("남성");
  const [userAge, setUserAge] = useState<number>(33);
  const [userRegion, setUserRegion] = useState("서울/수도권");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    if (!textToSend) setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          userContext: {
            name: userName || "상담 고객",
            gender: userGender,
            age: userAge,
            region: userRegion,
          },
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "답변을 불러오지 못했습니다.");
      }

      const botMsg: ChatMessage = {
        id: "assistant-" + Date.now(),
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: "err-" + Date.now(),
        role: "assistant",
        content: "상담 중 연결 지연이 발생했습니다. 다시 질문해 주시거나 대표전화(1688-4398)로 문의 부탁드립니다.",
        timestamp: new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const sampleQuestions = [
    "기존 결정사 500만원 가입했다가 횟수만 날렸는데, 오늘의 연인은 뭐가 다른가요?",
    "왜 성혼성사비가 없는 결정사보다 성혼성사비를 빨리 받고 싶어하는 회사가 좋은가요?",
    "33한 매칭체험권 중에서 왜 110만원 '5스타'를 가장 추천하시나요?",
    "제 나이(30대)와 조건에서 현실적으로 결혼을 위해 가장 먼저 점검해야 할 것은 무엇인가요?",
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6 bg-white text-[#37352f]">
      {/* Notion Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#e3e2e0] gap-3">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">💬</span>
            <div>
              <h1 className="text-xl font-bold text-[#37352f]">
                최프로 1:1 맞춤 결혼 & 연애 상담실
              </h1>
              <p className="text-xs text-[#787774]">
                27년 경력 인적 데이터베이스 & 기업 컨설팅 노하우로 설계된 솔직한 현실 상담
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            onClick={() => onOpenRegisterModal("최프로 1:1 심층 상담 우선 예약")}
            className="px-3.5 py-2 bg-[#2383e2] hover:bg-[#1a73e8] text-white rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 shadow-xs"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>1:1 유선 상담 일정 예약 ➔</span>
          </button>
          <button
            onClick={() => {
              if (confirm("대화 내용을 초기화하시겠습니까?")) {
                setMessages([messages[0]]);
              }
            }}
            className="p-1.5 text-[#9b9a97] hover:text-[#37352f] rounded hover:bg-[#f1f1ef] transition-colors cursor-pointer"
            title="대화 초기화"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Customer Quick Context Bar (Optional Notion Inline Properties) */}
      <div className="bg-[#f7f6f3] border border-[#e3e2e0] rounded-lg p-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-semibold text-[#787774] flex items-center space-x-1">
            <User className="w-3.5 h-3.5" />
            <span>내 프로필 설정 (더 정확한 맞춤 상담):</span>
          </span>
          <div className="flex items-center space-x-1.5">
            <span className="text-[#787774]">성별:</span>
            <select
              value={userGender}
              onChange={(e) => setUserGender(e.target.value as any)}
              className="bg-white border border-[#d3d1cb] rounded px-2 py-1 text-xs"
            >
              <option value="남성">남성</option>
              <option value="여성">여성</option>
            </select>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="text-[#787774]">나이:</span>
            <input
              type="number"
              value={userAge}
              onChange={(e) => setUserAge(Number(e.target.value))}
              min={24}
              max={65}
              className="w-14 bg-white border border-[#d3d1cb] rounded px-2 py-1 text-xs"
            />
            <span className="text-[#787774]">세</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <span className="text-[#787774]">지역:</span>
            <input
              type="text"
              value={userRegion}
              onChange={(e) => setUserRegion(e.target.value)}
              placeholder="예: 서울 강남"
              className="w-24 bg-white border border-[#d3d1cb] rounded px-2 py-1 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Quick Preset Prompts */}
      <div className="space-y-1.5">
        <div className="text-[11px] font-semibold text-[#787774]">자주 묻는 최프로 추천 질문:</div>
        <div className="flex flex-wrap gap-1.5">
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(q)}
              disabled={isLoading}
              className="px-2.5 py-1 bg-white border border-[#e3e2e0] hover:border-[#2383e2] hover:bg-[#f7f6f3] text-[#37352f] rounded text-[11px] text-left transition-colors cursor-pointer disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="border border-[#e3e2e0] rounded-xl bg-white p-4 sm:p-6 min-h-[420px] max-h-[580px] overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isUser ? "flex-row-reverse space-x-reverse" : ""}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  isUser
                    ? "bg-[#37352f] text-white"
                    : "bg-[#2383e2] text-white"
                }`}
              >
                {isUser ? "나" : "최"}
              </div>

              {/* Bubble */}
              <div
                className={`max-w-[85%] rounded-lg p-3.5 text-xs sm:text-sm leading-relaxed ${
                  isUser
                    ? "bg-[#2383e2] text-white"
                    : "bg-[#f7f6f3] border border-[#e3e2e0] text-[#37352f]"
                }`}
              >
                {!isUser && (
                  <div className="text-[11px] font-bold text-[#2383e2] mb-1 flex items-center space-x-1">
                    <span>최프로 (27년 경력 수석 디렉터)</span>
                  </div>
                )}
                <div className="whitespace-pre-line">{msg.content}</div>
                <div
                  className={`text-[10px] mt-1.5 text-right ${
                    isUser ? "text-blue-100" : "text-[#9b9a97]"
                  }`}
                >
                  {msg.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#2383e2] text-white flex items-center justify-center text-xs font-bold">
              최
            </div>
            <div className="bg-[#f7f6f3] border border-[#e3e2e0] rounded-lg p-3.5 text-xs text-[#787774] flex items-center space-x-2">
              <div className="w-3.5 h-3.5 border-2 border-[#2383e2] border-t-transparent rounded-full animate-spin"></div>
              <span>최프로가 인적 DB 및 상담 전략을 정리하고 있습니다...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center space-x-2"
      >
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="최프로에게 결혼 고민, 이상형 조건, 결정사 관련 궁금한 점을 적어주세요..."
          disabled={isLoading}
          className="flex-1 px-4 py-3 bg-white border border-[#d3d1cb] rounded-lg text-xs sm:text-sm focus:outline-none focus:border-[#2383e2] focus:ring-1 focus:ring-[#2383e2]"
        />
        <button
          type="submit"
          disabled={!inputMessage.trim() || isLoading}
          className="px-5 py-3 bg-[#2383e2] hover:bg-[#1a73e8] text-white rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 flex items-center space-x-1"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">전송</span>
        </button>
      </form>
    </div>
  );
};
