const { GoogleGenAI } = require('@google/genai');

const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

async function generateContent(prompt) {
    if (!ai) {
        return 'Gemini API is not configured yet. Set GEMINI_API_KEY in your environment to enable live AI responses.';
    }

    try {
        const result = await ai.models.generateContent({
            model: 'gemini-2.0-flash',
            contents: prompt,
        });

        return result.text;
    } catch (error) {
        console.error('AI generation failed:', error.message);
        return 'The AI service is temporarily unavailable. Please try again shortly.';
    }
}

module.exports = { generateContent };