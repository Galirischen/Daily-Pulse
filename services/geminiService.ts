
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getDeepInsight = async (topic: string, content: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const prompt = `你是一位资深的行业分析师。请针对以下内容进行深度解读，分析其背后的逻辑、对行业的长期影响以及对读者的实际建议。

话题: ${topic}
内容: ${content}

请以专业、简练且富有洞察力的方式回答。`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 32768 }
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "暂时无法生成深度见解，请稍后再试。";
  }
};

export const refreshDailyNews = async (detailLevel: number) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const detailMap = ["简明扼要（仅核心事实）", "标准深度（包含背景）", "极尽详细（深度剖析与数据）"];
  const detailDescription = detailMap[detailLevel] || detailMap[1];
  const today = new Date().toISOString().split('T')[0];

  const prompt = `今天是 ${today}。请作为资深主编，为我生成一组“每日要闻”。
  你需要涵盖以下 8 个板块，每个板块请生成 4 条最具代表性的热门要闻（确保数量一致）：
  1. 金融风向标 (FINANCE): 黄金、汇率、大盘、宏观大事。
  2. 科技与投融资 (TECH): AI演进、独角兽动态、一级市场、硬件供应链。
  3. 时尚圈情报 (FASHION): 奢侈品牌动态、数字化转型、设计趋势。
  4. 体育板块 (SPORTS): 网球动态（如 ATP/WTA 巡回赛、球员表现、装备科技）。
  5. 游戏圈资讯 (GAMING): 3A大作、主机硬件动态、电竞产业。
  6. 出海业务 (GLOBAL): 关注中企出海、全球市场动向、跨国贸易环境。
  7. 上海本地动态 (SHANGHAI): 浦东国资、金融中心建设、本地政策。
  8. 心识与生活美学 (LIFESTYLE): 身心健康前沿、功能医学、心理愈疗、审美生活志。

  内容详细程度要求：${detailDescription}。
  
  请严格按照以下 JSON 数组格式输出：
  [
    {
      "category": "FINANCE" | "TECH" | "FASHION" | "SPORTS" | "GAMING" | "LIFESTYLE" | "SHANGHAI" | "GLOBAL",
      "title": "标题",
      "summary": "简短摘要",
      "content": "详细内容全文",
      "tags": ["标签1", "标签2"],
      "timestamp": "时间（如 09:00 AM）"
    }
  ]`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              title: { type: Type.STRING },
              summary: { type: Type.STRING },
              content: { type: Type.STRING },
              tags: { type: Type.ARRAY, items: { type: Type.STRING } },
              timestamp: { type: Type.STRING },
            },
            required: ["category", "title", "summary", "content", "tags", "timestamp"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Refresh News Error:", error);
    return null;
  }
};

export const chatWithGemini = async (message: string, history: { role: string; parts: { text: string }[] }[]) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const chat = ai.chats.create({
    model: "gemini-3-pro-preview",
    config: {
      systemInstruction: "你是一个专门为忙碌精英设计的智能助手，擅长分析金融、科技、时尚、体育（尤其是网球）、游戏、上海以及全球出海资讯。请用简洁、犀利、有逻辑的语言回答。",
      thinkingConfig: { thinkingBudget: 32768 }
    }
  });

  try {
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "AI 思考过于深入，出了一点小状况。";
  }
};
