import api from "./api";

const profileService = {
    getProfile: async () => {
        const response = await api.get("/api/customers/profile");
        return response.data;
    },
    updateProfile: async (profileData) => {
        const response = await api.put("/api/customers/profile", profileData);
        return response.data;
    },
};

export default profileService;