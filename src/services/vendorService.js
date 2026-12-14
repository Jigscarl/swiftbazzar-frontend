import api from "./api";

const vendorService = {
    getMyApplication: async () => {
        const response = await api.get("/api/vendors/my-application");
        return response.data;
    },
    submitApplication: async (applicationData) => {
        const response = await api.post("/api/vendors/applications", applicationData);
        return response.data;
    },

};

export default vendorService;