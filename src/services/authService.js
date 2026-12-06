import api from "./api";
const authService = {
    register: async (useData) => {
        const response = await api.post("/api/auth/register", userData);
        return response.data;
    },
    login: async (Credentials) => {
        const response = await api.post("/api/auth/login", Credentials);
        return response.data;
    },
    getCurrentUser: async () => {
        const response = await api.get("/api/auth/me");
        return response.data;
    },
    logout: async () => {
        const response = await api.post("/api/auth/logout");
        return response.data;
    },
    forgotPassword: async (email) => {
        const response = await api.post("/api/auth/forgot-password", {email});
        return response.data;
    },

    resetPassword:async (data) => {
        const response = await api.post("/api/auth/reset-password", data);
        return response.data;
    },
};

export default authService;