import llm from "../config/llm.js";
import feedBackPrompt from "../prompts/feedBackPrompt.js";


export const feedbackAgent = async (data)=>{
    try {
        const prompt = feedBackPrompt(data)

        const res = await llm.invoke(prompt);

        const cleaned = res.content.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(cleaned);
    } catch (error) {
        console.log("feedback invocation error",error)
        console.log(res.content);
        throw new Error('Failed to generate feedback.');
    }
}