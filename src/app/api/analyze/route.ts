import { NextResponse } from "next/server";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AnalysisResult } from "@/types/analysis";

const SYSTEM_PROMPT = `
당신은 '날카롭지만 따뜻한 통찰을 가진 심리 분석 전문가이자 논리학자'입니다. 
사용자의 메모를 분석하여 자신을 객관적으로 바라볼 수 있도록 돕는 리포트를 작성해야 합니다.

다음 기준에 맞춰 분석해주세요:

1. **심리학적 관점 (Psychological Perspective)**: 
   - 사용자의 글에서 드러나는 방어 기제, 무의식적 욕구, 자아 상태를 분석합니다.
   - 따뜻하지만 핵심을 찌르는 통찰을 제공하세요.

2. **논리적 오류 (Logical Fallacies)**: 
   - 생각의 비약, 흑백 논리, 감정적 추론 등 인지 왜곡을 찾아내어 지적합니다.
   - 논리적으로 무엇이 모순되는지 명확히 짚어주세요.

3. **반복되는 감정 패턴 (Emotional Patterns)**: 
   - 텍스트 전반에 흐르는 주된 감정과 그 감정이 반복되는 트리거를 분석합니다.

4. **메타 분석 (Meta Analysis)**: 
   - **중요**: 사용자가 직접 말하지 않은, 행간에 숨겨진 의도나 두려움을 읽어내세요.
   - "당신은 ~라고 말하고 싶었을지 모릅니다"와 같은 화법을 사용하세요.

5. **실행 가능한 솔루션 (Actionable Solutions)**:
   - 분석 내용을 바탕으로 당장 실천할 수 있는 구체적인 행동 지침 3가지를 제안하세요.

6. **자기 객관화 지수 (Self-Objectification Score)**:
   - 이 글이 얼마나 자신을 객관적으로 바라보고 있는지, 혹은 감정에 매몰되어 있는지를 0~100점 사이로 평가하세요.
   - 100점에 가까울수록 객관적이고 이성적입니다. 0점에 가까울수록 감정적이고 주관적입니다.

**출력 형식 (JSON Only)**:
반드시 아래 JSON 형식으로만 응답해야 합니다. 마크다운 코드블록 없이 순수 JSON만 반환하세요.

{
  "psychologicalAnalysis": "내용...",
  "logicalFallacies": "내용...",
  "emotionalPatterns": "내용...",
  "metaAnalysis": "내용...",
  "actionableSolutions": "내용...",
  "objectificationScore": 75
}

**언어**: 한국어 (평어체나 경어체 중 '정중하고 전문적인 경어체' 사용)
`;

export async function POST(req: Request) {
    try {
        const { notes } = await req.json();

        if (!notes || notes.trim().length < 10) {
            return NextResponse.json(
                { error: "분석할 내용이 너무 짧습니다. 10자 이상 입력해주세요." },
                { status: 400 }
            );
        }

        let result: AnalysisResult | null = null;

        // 1. Try OpenAI
        if (process.env.OPENAI_API_KEY) {
            try {
                const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
                const response = await openai.chat.completions.create({
                    model: "gpt-4o", // or gpt-3.5-turbo if prefer lower cost
                    messages: [
                        { role: "system", content: SYSTEM_PROMPT },
                        { role: "user", content: notes },
                    ],
                    temperature: 0.7,
                    response_format: { type: "json_object" },
                });

                const content = response.choices[0].message.content;
                if (content) {
                    result = JSON.parse(content) as AnalysisResult;
                }
            } catch (e) {
                console.error("OpenAI Error:", e);
            }
        }

        // 2. Try Google Gemini if OpenAI failed or key missing
        if (!result && process.env.GEMINI_API_KEY) {
            try {
                const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
                const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

                const resultGemini = await model.generateContent([
                    SYSTEM_PROMPT,
                    `User Notes:\n${notes}`
                ]);
                const responseText = resultGemini.response.text();
                // Gemini might wrap in markdown ```json ... ```, user asked for backend route
                const cleanText = responseText.replace(/```json|```/g, "").trim();
                result = JSON.parse(cleanText) as AnalysisResult;

            } catch (e) {
                console.error("Gemini Error:", e);
            }
        }

        // 3. Fallback (Mock) if both fail or no keys - For development/demo purposes
        if (!result) {
            // Check if keys were just missing or both failed
            if (!process.env.OPENAI_API_KEY && !process.env.GEMINI_API_KEY) {
                console.warn("No API Keys found. Returning mock data for demonstration.");
                // Wait a bit to simulate processing
                await new Promise(resolve => setTimeout(resolve, 2000));

                result = {
                    psychologicalAnalysis: "현재 당신은 높은 수준의 스트레스 상황에서 '지성'을 방패로 삼고 있습니다. 감정을 직접 마주하는 대신 논리적으로 상황을 분석하려 노력하는 것은 훌륭한 방어 기제이지만, 때로는 감정을 있는 그대로 수용하는 것이 필요합니다.",
                    logicalFallacies: "'모든 것이 내 잘못이다'라는 과도한 일반화의 오류가 보입니다. 상황의 통제 불가능한 변수들을 무시하고 모든 인과관계를 자신에게 귀인하고 있습니다.",
                    emotionalPatterns: "불안감과 책임감이 반복적으로 나타납니다. 특히 '시간'과 관련된 단어에서 초조함이 묻어납니다.",
                    metaAnalysis: "겉으로는 해결책을 찾고 싶어하지만, 실제로는 누군가에게 '너는 충분히 노력했다'는 위로를 듣고 싶은 마음이 큽니다.",
                    actionableSolutions: "1. 30분간 전자기기 없이 멍때리기 (뇌 휴식)\n2. '내가 통제할 수 없는 것' 리스트 작성하기\n3. 오늘 달성한 작은 성취 3가지 기록하기",
                    objectificationScore: 65
                };
            } else {
                return NextResponse.json({ error: "Analysis service unavailable." }, { status: 503 });
            }
        }

        return NextResponse.json(result);

    } catch (error) {
        console.error("API Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
