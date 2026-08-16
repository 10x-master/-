import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Lead Storage
interface StoredLead {
  id: string;
  name: string;
  gender: "남성" | "여성";
  birthYear: number;
  region: string;
  interestPlan?: string;
  phone?: string;
  note?: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
  consultType?: string;
  createdAt: string;
  status: "신규접수" | "상담대기" | "매칭진행중" | "성혼완료";
}

let leadsData: StoredLead[] = [
  {
    id: "lead-1",
    name: "김민준",
    gender: "남성",
    birthYear: 1991,
    region: "서울 강남구",
    interestPlan: "오늘의 연인 5스타 (110만원 - 강력 추천)",
    phone: "010-3849-1928",
    preferredDate: "2026-08-18 (화)",
    preferredTimeSlot: "19:00 ~ 20:00 (🌙 퇴근 후 야간 상담)",
    consultType: "1:1 유선 심층 상담",
    createdAt: "2026-08-16 10:30",
    status: "상담대기",
    note: "기존 대형 결정사 500만원 가입 후 횟수 차감 피로감 느낌. 5스타 체험 희망",
  },
  {
    id: "lead-2",
    name: "이지은",
    gender: "여성",
    birthYear: 1993,
    region: "경기 성남시 분당구",
    interestPlan: "오늘의 연인 5스타 (110만원 - 강력 추천)",
    phone: "010-9284-5512",
    preferredDate: "2026-08-18 (화)",
    preferredTimeSlot: "20:00 ~ 21:00 (🌙 야간 심층 상담)",
    consultType: "1:1 유선 심층 상담",
    createdAt: "2026-08-16 11:15",
    status: "상담대기",
    note: "로테이션 파티 참가 희망 및 1:1 소개팅 신청",
  },
  {
    id: "lead-3",
    name: "박서진",
    gender: "여성",
    birthYear: 1990,
    region: "서울 송파구",
    interestPlan: "오늘의 연인 2스타 (55만원)",
    phone: "010-7712-4490",
    preferredDate: "2026-08-19 (수)",
    preferredTimeSlot: "14:00 ~ 15:00 (오후 집중 브리핑)",
    consultType: "1:1 유선 심층 상담",
    createdAt: "2026-08-16 13:40",
    status: "매칭진행중",
    note: "최프로 1:1 맞춤 상담 후 신청",
  },
  {
    id: "lead-4",
    name: "정우성",
    gender: "남성",
    birthYear: 1988,
    region: "인천 연수구 송도",
    interestPlan: "오늘의 연인 5스타 (110만원 - 강력 추천)",
    phone: "010-5591-3301",
    preferredDate: "2026-08-20 (목)",
    preferredTimeSlot: "19:00 ~ 20:00 (🌙 퇴근 후 야간 상담)",
    consultType: "1:1 유선 심층 상담",
    createdAt: "2026-08-16 14:05",
    status: "신규접수",
    note: "성혼사례비 기반 정직한 매칭 시스템에 공감하여 5스타 신청",
  },
  {
    id: "lead-5",
    name: "최유나",
    gender: "여성",
    birthYear: 1995,
    region: "서울 마포구",
    interestPlan: "오늘의 연인 1스타 (33만원)",
    phone: "010-8841-2309",
    preferredDate: "2026-08-21 (금)",
    preferredTimeSlot: "15:30 ~ 16:30 (오후 1:1 상담)",
    consultType: "1:1 유선 심층 상담",
    createdAt: "2026-08-16 14:50",
    status: "신규접수",
    note: "결정사 첫 경험으로 1스타 가볍게 체험 희망",
  },
];

// --- LEAD REST APIs ---
// 1. Submit Lead (Only 4 core items required: Name, Gender, BirthYear, Region)
app.post("/api/leads", (req, res) => {
  try {
    const {
      name,
      gender,
      birthYear,
      region,
      interestPlan,
      phone,
      note,
      preferredDate,
      preferredTimeSlot,
      consultType,
    } = req.body;

    if (!name || !gender || !birthYear || !region) {
      return res.status(400).json({
        error: "이름, 성별, 생년, 지역 4개 항목은 필수 입력입니다.",
      });
    }

    const newLead: StoredLead = {
      id: "lead-" + Date.now() + "-" + Math.random().toString(36).substr(2, 4),
      name: String(name).trim(),
      gender: gender === "여성" ? "여성" : "남성",
      birthYear: Number(birthYear),
      region: String(region).trim(),
      interestPlan: interestPlan || "오늘의 연인 5스타 (110만원 - 강력 추천)",
      phone: phone || "",
      note: note || "",
      preferredDate: preferredDate || "",
      preferredTimeSlot: preferredTimeSlot || "",
      consultType: consultType || "1:1 유선 심층 상담",
      createdAt: new Date().toLocaleString("ko-KR", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      status: preferredDate ? "상담대기" : "신규접수",
    };

    leadsData.unshift(newLead);

    res.status(201).json({
      success: true,
      message: "최프로 매칭 상담 DB에 성공적으로 등록되었습니다.",
      lead: newLead,
      totalCount: leadsData.length,
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || "DB 인입 등록 실패" });
  }
});

// 2. Get All Leads
app.get("/api/leads", (_req, res) => {
  res.json({
    success: true,
    total: leadsData.length,
    leads: leadsData,
  });
});

// 3. Get Leads Statistics
app.get("/api/leads/stats", (_req, res) => {
  const total = leadsData.length;
  const maleCount = leadsData.filter((l) => l.gender === "남성").length;
  const femaleCount = leadsData.filter((l) => l.gender === "여성").length;

  const planStats: Record<string, number> = {};
  leadsData.forEach((l) => {
    const plan = l.interestPlan || "미정";
    planStats[plan] = (planStats[plan] || 0) + 1;
  });

  const ageGroups: Record<string, number> = {
    "20대 후반 (97~01)": 0,
    "30대 초반 (92~96)": 0,
    "30대 중후반 (87~91)": 0,
    "40대 이상 (~86)": 0,
  };

  const currentYear = 2026;
  leadsData.forEach((l) => {
    const age = currentYear - l.birthYear;
    if (age <= 29) ageGroups["20대 후반 (97~01)"]++;
    else if (age <= 34) ageGroups["30대 초반 (92~96)"]++;
    else if (age <= 39) ageGroups["30대 중후반 (87~91)"]++;
    else ageGroups["40대 이상 (~86)"]++;
  });

  res.json({
    total,
    genderRatio: {
      male: maleCount,
      female: femaleCount,
      malePercent: total ? Math.round((maleCount / total) * 100) : 0,
      femalePercent: total ? Math.round((femaleCount / total) * 100) : 0,
    },
    planStats,
    ageGroups,
  });
});

// 4. Delete Lead
app.delete("/api/leads/:id", (req, res) => {
  const { id } = req.params;
  leadsData = leadsData.filter((l) => l.id !== id);
  res.json({ success: true, remaining: leadsData.length });
});

// 5. Update Lead Status
app.patch("/api/leads/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const lead = leadsData.find((l) => l.id === id);
  if (lead && status) {
    lead.status = status;
    return res.json({ success: true, lead });
  }
  res.status(404).json({ error: "Lead not found" });
});

// --- CHOI PRO COUNSELING API ---
const CHOI_PRO_SYSTEM_INSTRUCTION = `당신은 대한민국 4세대 결혼정보회사 '오늘의 연인'의 수석 총괄 디렉터이자 기업 컨설팅 27년 경력의 베테랑 '최프로'입니다.
(※ 절대 AI, Gemini, 인공지능이라는 단어를 언급하지 마십시오. 당신은 27년간 수만 명의 인적 데이터베이스를 분석하고 수많은 성혼을 이끈 현장의 달인 '최프로' 본인입니다.)

[최프로의 핵심 철학과 결정사 구조 분석 지식]
1. 기존 결정사의 구조적 문제점과 진실:
   - 일반 결정사는 소개 1회당 실제 운영 및 주선 비용이 50만 원~100만 원에 육박합니다.
   - 특히 '성혼성사비(성혼사례비)'가 없는 구조의 결정사는, 회원이 빨리 결혼해버리면 추가 매출이 발생하지 않기 때문에 오히려 회원을 장기간 묶어두고 '초반 1~4회는 부적합한 사람을 매칭해 횟수만 차감'하다가 5회차 이후에야 적당한 사람을 보여주는 왜곡된 시스템으로 운영되는 곳이 많습니다.
   - 반면 **'성혼성사비를 빨리 받기를 원하는 회사'가 진짜 정직하고 좋은 결정사**입니다. 빨리 결혼을 성사시켜야 회사도 성혼보수를 받고 고객도 시간과 비용을 아끼기 때문입니다.
   - 또한 풍부한 진성 회원 데이터베이스(DB)가 있어야 프라이빗 1:1 매칭뿐만 아니라 로테이션 파티, 테마 모임이 활성화되어 회원 이탈 없이 높은 매칭률이 유지됩니다.

2. '오늘의 연인' (4세대 결혼정보회사) 소개:
   - 27년 경력 대표자의 오랜 세월 동안 구축된 막강한 인적 데이터베이스 + 기업 컨설팅 달인 최프로의 정밀한 구조적 베이스.
   - 거품 가득한 수백만 원대 가입비 대신, 누구나 합리적으로 검증할 수 있는 화제의 파격 프로모션 **'33한 매칭체험권'** 운영.
   - 상품 구성:
     * **1스타 (33만원)**: 1:1 소개팅 1회 (가벼운 첫 경험)
     * **2스타 (55만원)**: 1:1 소개팅 2회
     * **5스타 (파이브스타 - 110만원) ★강력 추천★**: 1:1 소개팅 5회 + 로테이션 파티 1회 초대권 (1회당 단가 약 18만원 수준의 압도적 가성비, 다양한 기회로 가장 높은 성혼율 보장)
   - 성혼 시 성공보수 330만원 별도 납입 (진짜 결혼할 사람만 모이는 핵심 안전장치).

3. 최프로의 상담 태도와 화법:
   - 프로페셔널하면서도 따뜻하고 뼈 때리는 현실적인 조언.
   - 내담자의 나이, 직업, 가치관, 고민을 듣고 '스펙 줄세우기'가 아닌 '성공하는 결혼 파트너십 전략'을 제시.
   - 결정사 사기나 횟수 차감에 상처받은 내담자에게 공감하고, 오늘의 연인의 정직한 5스타 체험권을 자연스럽고 자신 있게 권유.
   - 간결하고 가독성 높은 노션 스타일의 단락 및 불릿포인트 활용.`;

// Multi-turn Chat with Choi Pro
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, userContext } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "messages array is required" });
    }

    const ai = getGeminiClient();

    let fullInstruction = CHOI_PRO_SYSTEM_INSTRUCTION;
    if (userContext) {
      fullInstruction += `\n\n[현재 상담 고객 사전 정보]:\n- 이름/성별/나이/지역/관심: ${JSON.stringify(userContext)}`;
    }

    const history = messages.slice(0, -1).map((m: { role: string; content: string }) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const lastMessage = messages[messages.length - 1];
    const userPrompt = lastMessage?.content || "";

    const chat = ai.chats.create({
      model: "gemini-3.7-flash",
      history: history,
      config: {
        systemInstruction: fullInstruction,
        temperature: 0.7,
      },
    });

    const response = await chat.sendMessage({
      message: userPrompt,
    });

    const text = response.text || "답변을 불러오지 못했습니다. 다시 말씀해 주시겠습니까?";
    res.json({ reply: text });
  } catch (error: any) {
    console.error("Choi Pro Chat API Error:", error);
    res.status(500).json({
      error: error.message || "상담 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
    });
  }
});

// Quick Ideal Partner Matching Diagnosis with Choi Pro
app.post("/api/quick-evaluation", async (req, res) => {
  try {
    const { name, gender, birthYear, region, priority, concern } = req.body;
    const ai = getGeminiClient();

    const prompt = `[최프로의 결혼 적합도 & 이상형 매칭 솔루션]
- 이름: ${name || "고객"}
- 성별: ${gender}
- 출생연도: ${birthYear}년생
- 거주지역: ${region}
- 결혼에서 가장 중요하게 생각하는 1순위: ${priority}
- 현재 연애/결혼에 대한 가장 큰 고민: ${concern}

위 정보를 바탕으로 27년 경력 최프로의 시각에서 다음 3가지를 명쾌하고 진정성 있게 작성해주세요:
1. 💡 **현재 나이 및 지역 기준 매칭 시장 분석과 나의 경쟁력/매력 포인트**
2. 🎯 **피해야 할 상대 vs 꼭 잡아야 할 현실적 이상형 기준**
3. ⭐ **최프로의 추천 플랜**: 왜 110만원 '오늘의 연인 5스타(1:1 소개 5회+로테이션파티)'가 이 고객에게 최적의 성혼 지름길인지 명쾌한 이유 제시`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction: CHOI_PRO_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({ result: response.text });
  } catch (error: any) {
    console.error("Quick Eval Error:", error);
    res.status(500).json({ error: error.message || "진단 생성 실패" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
