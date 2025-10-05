
import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisReport } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    instagram: {
      type: Type.OBJECT,
      properties: {
        platform: { type: Type.STRING },
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        currentMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
        solutions: { type: Type.ARRAY, items: { type: Type.STRING } },
        suggestedBio: { type: Type.STRING },
        contentIdeas: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['post', 'video'] },
            },
            required: ['title', 'description', 'type']
          }
        },
        beforeAfter: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              metric: { type: Type.STRING },
              current: { type: Type.STRING },
              target: { type: Type.STRING },
              notes: { type: Type.STRING },
            },
            required: ['metric', 'current', 'target', 'notes']
          }
        },
      },
      required: ['platform', 'strengths', 'weaknesses', 'currentMistakes', 'solutions', 'suggestedBio', 'contentIdeas', 'beforeAfter']
    },
    x: {
      type: Type.OBJECT,
      properties: {
        platform: { type: Type.STRING },
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        currentMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
        solutions: { type: Type.ARRAY, items: { type: Type.STRING } },
        suggestedBio: { type: Type.STRING },
        contentIdeas: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['post', 'video'] },
            },
            required: ['title', 'description', 'type']
          }
        },
        beforeAfter: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              metric: { type: Type.STRING },
              current: { type: Type.STRING },
              target: { type: Type.STRING },
              notes: { type: Type.STRING },
            },
            required: ['metric', 'current', 'target', 'notes']
          }
        },
      },
      required: ['platform', 'strengths', 'weaknesses', 'currentMistakes', 'solutions', 'suggestedBio', 'contentIdeas', 'beforeAfter']
    },
    tiktok: {
      type: Type.OBJECT,
      properties: {
        platform: { type: Type.STRING },
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
        currentMistakes: { type: Type.ARRAY, items: { type: Type.STRING } },
        solutions: { type: Type.ARRAY, items: { type: Type.STRING } },
        suggestedBio: { type: Type.STRING },
        contentIdeas: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['post', 'video'] },
            },
            required: ['title', 'description', 'type']
          }
        },
        beforeAfter: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              metric: { type: Type.STRING },
              current: { type: Type.STRING },
              target: { type: Type.STRING },
              notes: { type: Type.STRING },
            },
            required: ['metric', 'current', 'target', 'notes']
          }
        },
      },
      required: ['platform', 'strengths', 'weaknesses', 'currentMistakes', 'solutions', 'suggestedBio', 'contentIdeas', 'beforeAfter']
    },
  },
  required: ['instagram', 'x', 'tiktok']
};


export const generateSocialMediaAnalysis = async (): Promise<AnalysisReport> => {
  const prompt = `
    أنت خبير استراتيجي في وسائل التواصل الاجتماعي ومحلل بيانات. قم بتحليل شامل للحسابات التالية لجمعية 'جمعية عمارة المساجد' (@eimara_sa) في السعودية:
    - Instagram: https://www.instagram.com/eimara_sa
    - X: https://x.com/eimara_sa
    - TikTok: https://www.tiktok.com/@eimara_sa

    ملاحظة: لا يمكنك الوصول إلى بيانات حقيقية ومباشرة، لذا قم بتحليل افتراضي احترافي بناءً على الممارسات الشائعة لهذه الأنواع من الحسابات (جمعيات خيرية دينية في السعودية تركز على بناء ورعاية المساجد). يجب أن يكون تحليلك دقيقاً وواقعياً قدر الإمكان.

    لكل منصة (Instagram, X, TikTok)، قم بتوفير ما يلي:
    1.  **strengths**: قائمة بنقاط القوة المحتملة (مثل: محتوى هادف، هوية بصرية واضحة).
    2.  **weaknesses**: قائمة بنقاط الضعف المحتملة (مثل: قلة التفاعل، محتوى غير متنوع).
    3.  **currentMistakes**: قائمة بأبرز الأخطاء الحالية في المحتوى والتصميم (مثل: استخدام صور منخفضة الجودة، عدم الرد على التعليقات).
    4.  **solutions**: قائمة بحلول وتوصيات عملية وقابلة للتنفيذ.
    5.  **suggestedBio**: نص مقترح للسيرة الذاتية (بايو) يكون احترافيًا وجذابًا ومناسبًا لكل منصة.
    6.  **contentIdeas**: مصفوفة من 3 أفكار للمحتوى، كل فكرة تحتوي على عنوان، وصف، ونوع (post أو video).
    7.  **beforeAfter**: جدول مقارنة "قبل وبعد" يوضح المقاييس الحالية والمتوقعة. يجب أن يتضمن مقاييس مثل التفاعل، الوصول، ونمو المتابعين.

    تأكد من أن جميع النصوص باللغة العربية.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const jsonText = response.text.trim();
    const data = JSON.parse(jsonText);

    return data as AnalysisReport;
  } catch (error) {
    console.error("Error generating social media analysis:", error);
    throw new Error("Failed to generate analysis from Gemini API.");
  }
};
