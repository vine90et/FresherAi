import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import roadMapPrompt from "../config/roadmap.prompt.js";
import llm from "../config/llm.js";

const roadmapAgent = async (state)=>{
    try {
        const resume = state.useResume ? {
            skills: state.resume.skills,
            missingSkills: state.resume.missingSkills,
            projects: state.resume.projects,
            experience: state.resume.experience,
            score: state.resume.score,
            suggestedRole: state.resume.suggestedRole,
            recommendations: state.resume.recommendations,
        } : null;

        const response = await llm.invoke([
            new SystemMessage(roadMapPrompt),
            new HumanMessage (`
                Target Role: ${state.role}
                Target package: ${state.targetPackage}
                Resume: ${
                    JSON.stringify(resume, null, 2)
                }
            `)
        ])

        const roadmap = JSON.parse(response.content
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim())

        const capitalize = (value = "") => 
            value.charAt(0).toUpperCase() +
            value.slice(1).toLowerCase()

        roadmap.level = capitalize(roadmap.level)

        roadmap.modules = (roadmap.modules || []).map(((modules) => ({
            ...modules,
            difficulty: capitalize(modules.difficulty),
        })))

        return {
            ...state,
            roadmap
        }
    } catch (error) {
        console.log("Roadmap Agent error: ", error);

        throw error
    }
}

export default roadmapAgent;