import api from "../utils/axios"

export const startInterview = async (data)=>{
    try {
        const res = await api.post("/api/interview/start", data)
        return res.data 
    } catch (error) {
        console.log(error)
        return null;
    }
}

export const getInterview = async(id)=>{
    try {
        const res = await api.get(`/api/interview/${id}`)
        return res;
    } catch (error) {
        console.log("geInterview", error)
        return null;
    }
}


export const submitAnswer = async(answer)=>{
    try {
        const res = await api.post("/api/interview/answer", answer);
        return res.data;
    } catch (error) {
        console.log(error)
        return null;
        
    }
}

export const getAllInterview = async()=>{
    try {
        const res = await api.get("/api/interview/all");
        console.log(res.data)
        return res.data;
    } catch (error) {
        console.log(error)
        return null;
        
    }
}