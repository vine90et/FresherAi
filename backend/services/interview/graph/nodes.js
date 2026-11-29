import { feedbackAgent } from "../agents/feedback.agent.js";
import { interviewAgent } from "../agents/interview.agent.js";
import { summaryAgent } from "../agents/summaryAgent.js";

export async function interviewNode(state){
    const questions = await interviewAgent({
        role: state.role,
        type: state.type,
        useResume: state.useResume,
        resume: state.resume
    })

    return {
        questions
    }
}

export async function feedbackNode(state){
    const feedback = await feedbackAgent({
        question: state.question,
        answer: state.answer,
        difficulty: state.difficulty
    })

    return{
        feedback
    }
}

export async function summaryNode(state){
    console.log("🔥 SUMMARY NODE CALLED");
    
console.log("SUMMARY STATE:", state);
    const report = await summaryAgent({
        role: state.role,
        type: state.type,
        questions: state.questions
    })

    console.log("🔥 GENERATED REPORT:", report);
    return {
        report
    }  
}