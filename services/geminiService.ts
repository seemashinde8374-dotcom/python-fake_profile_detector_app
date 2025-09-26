import { GoogleGenAI, Type } from "@google/genai";
import { type AnalysisResult, FlagType } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        is_fake: {
            type: Type.BOOLEAN,
            description: "True if the profile is likely fake or spam, false otherwise."
        },
        confidence_score: {
            type: Type.INTEGER,
            description: "A score from 0 to 100 indicating the confidence level of the 'is_fake' prediction."
        },
        reasoning: {
            type: Type.STRING,
            description: "A brief, one or two sentence explanation for the determination, explaining how the detected flags contribute to the conclusion."
        },
        flags: {
            type: Type.ARRAY,
            description: "An array of specific red flags identified in the profile.",
            items: {
                type: Type.STRING,
                enum: Object.values(FlagType),
            }
        }
    },
    required: ["is_fake", "confidence_score", "reasoning", "flags"],
};

interface ProfileData {
    profileText: string;
    followers: number | null;
    following: number | null;
    posts: number | null;
    followerHistoryInfo?: string;
}

export const analyzeProfile = async ({ profileText, followers, following, posts, followerHistoryInfo }: ProfileData): Promise<AnalysisResult> => {
    let profileStats = "No follower/following data provided.";
    if (followers !== null || following !== null || posts !== null) {
        profileStats = `
- Followers: ${followers ?? 'Not provided'}
- Following: ${following ?? 'Not provided'}
- Posts: ${posts ?? 'Not provided'}

Consider these stats in your analysis. A very high following-to-follower ratio can indicate a bot. A very high follower count with a low number of posts can indicate bought followers. A very low number of posts in general can be a red flag.
`;
    }

    const prompt = `You are a sophisticated AI model trained to detect fake and spam profiles, similar to systems at major social networks. Your goal is to provide a nuanced analysis based on evidence.

Analyze the following profile information. Based on the combination of the text, stats, and historical data, determine if the profile is likely fake or created for spamming.

**Analysis Guidelines:**
1.  **Holistic Review:** Do not base your conclusion on a single indicator. Look for a pattern of multiple red flags.
2.  **Nuanced Reasoning:** Explain *how* the detected flags contribute to your conclusion. If multiple flags are present, describe how they create a stronger case.
3.  **Prioritize History:** A sudden drop in followers ('Follower Volatility') is a **very strong indicator** of a fake profile and should be weighted heavily.

**Spam & Inauthentic Behavior Detection:**
- **Aggressive Marketing:** Flag for high-pressure sales tactics, 'get rich quick' schemes, crypto scams, or promoting dubious products/services with a sense of urgency.
- **Inauthentic Engagement:** Flag text that seems designed to manipulate engagement, like gibberish comments, repetitive phrases known to be used by botnets, or aggressive baiting for DMs/follows.
- **Impersonation Risk:** Flag if the profile uses a well-known person's name or image, but the bio/text seems generic, off-topic, or suspicious, suggesting it's not the real person.

Profile Text to Analyze:
---
${profileText}
---

Profile Stats:
---
${profileStats}
---

Historical Follower Data:
---
${followerHistoryInfo ?? 'No historical data available for this profile.'}
---

Provide your final analysis in the specified structured JSON format.`;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: analysisSchema,
            },
        });

        const jsonText = response.text.trim();
        const parsedResult = JSON.parse(jsonText);

        // Basic validation
        if (typeof parsedResult.is_fake !== 'boolean' || typeof parsedResult.confidence_score !== 'number') {
            throw new Error("Invalid response format from AI model.");
        }
        
        return parsedResult as AnalysisResult;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a valid response from the AI model.");
    }
};