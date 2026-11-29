import llm from "../config/llm.js";
import hrprompt from "../prompts/hrInterviewprompt.js"
import Techniaclprompt from "../prompts/technical.InterviewPrompt.js"



export const interviewAgent = async (data)=>{
    try {
        const prompt = data?.type.toLowerCase() === "hr" ? hrprompt(data) : Techniaclprompt(data);

        const res = await llm.invoke(prompt);

        const cleaned = res.content.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(cleaned);
    } catch (error) {
        console.log("technical invocation error",error)
        console.log(res.content);
        throw new Error('Failed to generate interview question.');
    }
}