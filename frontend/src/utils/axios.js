import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL || "https://fresherai-gateway-9lvz.onrender.com",
    withCredentials: true
});

export default api;