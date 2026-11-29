import api from "../utils/axios";

export const getCurrentUser = async()=>{
    try {
        const res = await api.get("/api/me");
        return res.data;
    } catch (error) {
        return null;
    }
}

export const utilizeCoins = async(data)=>{
    try {
        const res = await api.post("/api/auth/use-coin", data)
        return res.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}