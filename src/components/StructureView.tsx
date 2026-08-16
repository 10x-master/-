import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Scale,
  Users,
  Building,
  TrendingDown,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface StructureViewProps {
  onOpenTickets: () => void;
  onOpenRegisterModal: (defaultPlan?: string) => void;
}

export const StructureView: React.FC<StructureViewProps> = ({
  onOpenTickets,
  onOpenRegisterModal,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8 bg-white text-[#37352f]">
      {/* Notion Page Header */}
      <div className="space-y-3 pb-6 border-b border-[#e3e2e0]">
        <div className="text-4xl sm:text-5xl">⚖️</div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="notion-tag notion-tag-red font-bold">업계 내부 고발 & 분석</span>
          <span className="notion-tag notion-tag-blue font-bold">4세대 매칭 시스템</span>
          <span className="notion-tag notion-tag-green font-bold">27년 최프로의 진실 리포트</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#37352f] tracking-tight">
          결혼정보회사의 구조적 진실: 왜 '성혼성사비'가 핵심인가?
        </h1>
        <p className="text-sm sm:text-base text-[#787774] leading-relaxed">
          대형 결정사에 수백만 원을 내고도 실망하셨나요? 
          결정사의 비즈니스 구조를 이해하면 왜 내가 그런 매칭을 받을 수밖에 없었는지 그 답이 명확해집니다.
        </p>
      </div>

      {/* Point 1: 1회 만남의 실제 비용 구조 */}
      <div className="border border-[#e3e2e0] rounded-xl p-6 bg-white space-y-4">
        <div className="flex items-center space-x-2 text-sm font-bold text-[#37352f]">
          <span className="w-6 h-6 rounded-full bg-[#37352f] text-white flex items-center justify-center text-xs">
            1
          </span>
          <span className="text-base sm:text-lg">소개팅 1회에 실제로 50만 원~100만 원의 원가가 듭니다</span>
        </div>
        <p className="text-xs sm:text-sm text-[#787774] leading-relaxed">
          결혼정보회사는 단순히 번호를 교환해주는 곳이 아닙니다. 
          혼인관계증명서, 원천징수, 졸업증명서 등 <strong>철저한 신원 인증과 서류 검증</strong>, 
          전담 커플매니저와 매칭매니저의 인건비, 프라이빗 장소 예약 및 사전 조율, 애프터 관리 등 
          <strong> 1회 만남을 성사시키는 데 실질적으로 50만 원에서 최대 100만 원 상당의 운영 비용</strong>이 투입됩니다.
        </p>
      </div>

      {/* Point 2: 성혼성사비 유무에 따른 치명적인 차이 (VS 비교) */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 text-sm font-bold text-[#37352f]">
          <span className="w-6 h-6 rounded-full bg-[#2383e2] text-white flex items-center justify-center text-xs">
            2
          </span>
          <span className="text-base sm:text-lg">
            성혼성사비가 없는 회사 vs 성혼성사비를 빨리 받고 싶어하는 회사
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bad Agency Model */}
          <div className="border-2 border-[#eb5757]/40 rounded-xl p-5 bg-[#fff5f5] space-y-3">
            <div className="flex items-center space-x-2">
              <span className="notion-tag notion-tag-red font-bold">기존 결정사의 왜곡된 구조</span>
            </div>
            <h3 className="font-bold text-sm text-[#eb5757]">
              ❌ '성혼성사비가 없는' 가입비 장사 모델
            </h3>
            <ul className="text-xs text-[#37352f] space-y-2 leading-relaxed">
              <li className="flex items-start space-x-1.5">
                <span className="text-[#eb5757] font-bold shrink-0">•</span>
                <span>
                  <strong>회원이 빨리 결혼하면 손해:</strong> 이미 가입비(300~600만원)를 전액 받았기 때문에, 회원이 1~2회 만에 성혼하면 추가 수익이 전혀 발생하지 않습니다.
                </span>
              </li>
              <li className="flex items-start space-x-1.5">
                <span className="text-[#eb5757] font-bold shrink-0">•</span>
                <span>
                  <strong>횟수 차감 꼼수:</strong> 1~4회차에는 고객의 이상형과 전혀 다른 상대를 소개하여 계약 횟수만 빠르게 소진시키고, 5회차가 넘어서야 겨우 괜찮은 프로필을 보여주며 재가입을 유도합니다.
                </span>
              </li>
            </ul>
          </div>

          {/* Good 4th Gen Model (Todays Lover) */}
          <div className="border-2 border-[#2383e2] rounded-xl p-5 bg-[#f0f7ff] space-y-3">
            <div className="flex items-center space-x-2">
              <span className="notion-tag notion-tag-blue font-bold">4세대 오늘의 연인 모델</span>
            </div>
            <h3 className="font-bold text-sm text-[#2383e2]">
              ✓ '성혼성사비를 빨리 받고자 하는' 정직한 시스템
            </h3>
            <ul className="text-xs text-[#37352f] space-y-2 leading-relaxed">
              <li className="flex items-start space-x-1.5">
                <span className="text-[#2383e2] font-bold shrink-0">•</span>
                <span>
                  <strong>진짜 좋은 회사는 성혼비를 빨리 원합니다:</strong> 결혼을 빨리 성사시켜야 회사도 성혼성사비(330만원)를 받고, 고객도 시간과 비용을 획기적으로 아낄 수 있습니다.
                </span>
              </li>
              <li className="flex items-start space-x-1.5">
                <span className="text-[#2383e2] font-bold shrink-0">•</span>
                <span>
                  <strong>1회차부터 최적 매칭 집중:</strong> 불필요하게 질질 끄는 일 없이, 27년 데이터베이스에서 가장 가능성 높은 최적의 진성 회원을 1회차부터 매칭합니다.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Point 3: 회원 DB 규모와 로테이션 파티의 중요성 */}
      <div className="border border-[#e3e2e0] rounded-xl p-6 bg-white space-y-4">
        <div className="flex items-center space-x-2 text-sm font-bold text-[#37352f]">
          <span className="w-6 h-6 rounded-full bg-[#37352f] text-white flex items-center justify-center text-xs">
            3
          </span>
          <span className="text-base sm:text-lg">
            회원 DB가 많아야 파티와 매칭 관리가 쉬워지고 회원이 줄지 않습니다
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#787774] leading-relaxed">
          회원 풀이 빈약한 소형 업체는 몇 명 안 되는 회원끼리 돌려막기 매칭을 할 수밖에 없습니다. 
          반면 <strong>27년 경력 대표자의 오랜 세월 구축된 풍부한 인적 데이터베이스</strong>가 있으면 
          1:1 소개팅뿐만 아니라 <strong>'로테이션 파티'</strong>를 지속적으로 개최할 수 있습니다.
          한자리에서 여러 검증된 인재들과 자연스럽게 대화하며 선택의 폭이 넓어지기 때문에 회원의 만족도와 성혼율이 비약적으로 상승합니다.
        </p>
      </div>

      {/* Solution: 33한 매칭체험권 5스타 (110만원) */}
      <div className="p-6 rounded-xl bg-[#f7f6f3] border border-[#e3e2e0] space-y-4">
        <div className="flex items-center space-x-2">
          <span className="text-2xl">💡</span>
          <div>
            <h3 className="font-bold text-base text-[#37352f]">
              최프로의 해답: '오늘의 연인 5스타' 체험권
            </h3>
            <p className="text-xs text-[#787774]">
              수백만 원대 회원권 대신, 110만 원으로 1:1 소개 5회 + 로테이션 파티 1회를 모두 누리세요.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-white p-3.5 rounded border border-[#e3e2e0]">
            <div className="font-bold text-[#2383e2] mb-1">✓ 회당 18만원 꼴</div>
            <div className="text-[#787774]">일반 결정사 원가(50~100만원) 대비 파격적인 가성비</div>
          </div>
          <div className="bg-white p-3.5 rounded border border-[#e3e2e0]">
            <div className="font-bold text-[#2383e2] mb-1">✓ 로테이션 파티 무료</div>
            <div className="text-[#787774]">1:1 만남의 한계를 극복하는 10~20인 프라이빗 파티 초대</div>
          </div>
          <div className="bg-white p-3.5 rounded border border-[#e3e2e0]">
            <div className="font-bold text-[#2383e2] mb-1">✓ 성혼 시 330만원</div>
            <div className="text-[#787774]">결혼에 성공했을 때만 지급하는 가장 합리적인 시스템</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={onOpenTickets}
            className="flex-1 py-3 bg-[#2383e2] hover:bg-[#1a73e8] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer text-center"
          >
            33한 매칭체험권 상품 보러가기 ➔
          </button>
          <button
            onClick={() => onOpenRegisterModal("오늘의 연인 5스타 (110만원 - 강력 추천)")}
            className="flex-1 py-3 bg-[#37352f] hover:bg-[#222222] text-white text-xs font-bold rounded-lg transition-colors cursor-pointer text-center"
          >
            5스타 체험권 즉시 접수하기
          </button>
        </div>
      </div>
    </div>
  );
};
