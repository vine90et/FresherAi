import graph from "../graph/graph.js";
import Interview from "../models/interview.model.js";
import redis from "../../../shared/redis/redis.js"

export const startInterview = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"]
        const {
            type,
            role,
            useResume = false,
            resume = {},
        } = req.body;

        if (!type || !role) return res.status(400).json({
            success: false,
            message: "type and role are required"
        })

        const result = await graph.invoke({
            action: "start",
            role,
            type,
            useResume,
            resume
        })

        const questions = result.questions;
        if (!questions || questions.length === 0) {
            return res.status(500).json({
                success: false,
                message: "Failed to generate interview question"
            })
        }

        const interview = await Interview.create({
            userId,
            type,
            role,
            useResume,
            questions,
            currentQuestion: 0,
            status: "in-progress"
        })

        await redis.del(`interview:${userId}`)

        return res.status(200).json({
            success: true,
            interviewId: interview._id,
            currentQuestion: 0,
            totalQuestions: interview.questions.length,
            question: interview.questions[0],
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

export const submitAnswer = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"]
        const { interviewId, answer } = req.body;

        if (!answer || !interviewId) {
            return res.status(400).json({
                success: false,
                message: "Interview Id and answers are required "
            })
        }

        const interview = await Interview.findOne({
            _id: interviewId,
            userId
        })

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found"
            })
        }

        if (interview.status === "completed") {
            return res.status(400).json({
                success: false,
                message: "Interview already completed"
            })
        }

        const index = interview.currentQuestion
        const currentQuestion = interview.questions[index]

        if (!currentQuestion) {
            return res.status(400).json({
                success: false,
                message: "Invalid question index"
            })
        }

        currentQuestion.userAnswer = answer;

        const completed = interview.currentQuestion + 1 >= interview.questions.length

        const result = await graph.invoke({
            action: "feedback",
            question: currentQuestion.question,
            answer,
            difficulty: currentQuestion.difficulty,
            completed,
            role: interview.role,
            type: interview.type,
            questions: interview.questions
        })
        currentQuestion.feedback = result.feedback

        interview.currentQuestion++;

        if (completed) {
            interview.status = "completed";

            interview.overallScore = result.report.overallScore ?? 0;

            interview.summary = result.report.summary ?? "";

            interview.strengths = result.report.strengths ?? result.report.strength ?? [];

            interview.weaknesses = result.report.weaknesses ?? result.report.weakness ?? [];

            interview.recommendations = result.report.recommendations ?? result.report.recommendation ?? [];

            await interview.save();
            await redis.del(`interview:${userId}`);

            return res.status(200).json({
                success: true,
                completed: true,
                feedback: result.feedback,
                interview
            });
        }

        await interview.save();
        
        await redis.del(`interview:${userId}`)

        return res.status(200).json({
            success: true,
            completed: false,

            currentQuestion: interview.currentQuestion,

            question:
                interview.questions[
                interview.currentQuestion
                ],
            feedback: result.feedback
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}

export const getInterview = async (req, res) => {
    try {
        const userid = req.headers["x-user-id"]
        const { id } = req.params;

        if (!userid) {
            return res.status(401).json({
                success: false,
                message: "User not authenticated"
            });
        }

        const interview = await Interview.findOne({
            _id: id,
            userId: userid
        })

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview Not found"
            })
        }
        return res.status(200).json({
            success: true,
            interview
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}


export const getAllInterview = async (req, res) => {
    try {
        const userId = req.headers["x-user-id"];

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        // Check Redis cache
        const cache = await redis.get(`interview:${userId}`);

        if (cache) {
            console.log("✅ Data served from Redis");
            return res.status(200).json(JSON.parse(cache));
        }

        // Fetch all interviews
        const interviews = await Interview.find({ userId })
            .sort({ createdAt: -1 });

        // Separate completed interviews
        const completed = interviews.filter(
            (item) => item.status === "completed"
        );

        // Calculate overall statistics
        const totalQuestion = interviews.reduce(
            (sum, item) => sum + item.questions.length,
            0
        );

        const averageScore = completed.length > 0
            ? Number(
                (
                    completed.reduce(
                        (sum, item) => sum + item.overallScore,
                        0
                    ) / completed.length
                ).toFixed(1)
            )
            : 0;

        const stats = {
            totalInterview: interviews.length,
            totalQuestion,
            completed: completed.length,
            averageScore
        };

        // Calculate average skill scores
        const getAverageData = (list) => {

            const skills = [
                { skill: "Correctness", key: "correctness" },
                { skill: "Clarity", key: "clarity" },
                { skill: "Relevance", key: "relevance" },
                { skill: "Detail", key: "details" },
                { skill: "Efficiency", key: "efficiency" },
                { skill: "Communication", key: "communication" },
                { skill: "Problem solving", key: "problemSolving" },
                { skill: "Creativity", key: "creativity" }
            ];

            const total = Object.fromEntries(
                skills.map(({ key }) => [key, 0])
            );

            let count = 0;

            list.forEach((interview) => {
                interview.questions.forEach((q) => {
                    const feedback = q.feedback || {};

                    skills.forEach(({ key }) => {
                        total[key] += Number(feedback[key]) || 0;
                    });

                    count++;
                });
            });

            return skills.map(({ skill, key }) => ({
                skill,
                score: count > 0
                    ? Math.round(total[key] / count)
                    : 0
            }));
        };

        // Separate technical and HR interviews
        const technicalInterviews = completed.filter(
            (item) => item.type === "technical"
        );

        const hrInterviews = completed.filter(
            (item) => item.type === "hr"
        );

        // Calculate skill averages
        const technicalData = getAverageData(technicalInterviews);
        const hrData = getAverageData(hrInterviews);

        // Interview counts
        const technicalCount = technicalInterviews.length;
        const hrCount = hrInterviews.length;

        // Final response
        const payload = {
            success: true,
            interviews,
            stats,
            technicalData,
            hrData,
            technicalCount,
            hrCount
        };

        // Store in Redis for 10 minutes
        await redis.set(
            `interview:${userId}`,
            JSON.stringify(payload),
            "EX",
            600
        );

        return res.status(200).json(payload);

    } catch (error) {
        console.error("Get All Interview Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
