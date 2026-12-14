import api from "./api";

const settingsService = {
    getSettings: async () => {
        const response = await api.get("/api/customers/settings");
        return response.data;
    },
    updateNotifications: async (preferences) => {
        const response = await api.put("/api/customers/settings/notifications", preferences);
        return response.data;
    },
    changePassword: async (passwordData) => {
        const response = await api.post("/api/auth/change-password", passwordData);
        return response.data;
    },

    logoutAllSessions: async () => {
        const response = await api.post("/api/auth/logout-all");
        return response.data;
    },
};

export default settingsService;