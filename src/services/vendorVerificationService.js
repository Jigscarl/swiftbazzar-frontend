import api from "./api";

const vendorVerificationService = {
    getDocuments: async () => {
        const response = await api.get("/api/vendor/verification-documents");
        return response.data;
    },

    uploadDocument: async ({ documentType, file, notes}) => {
        const formData = new FormData();
        formData.append("documentType", documentType);
        formData.append("file", file);
        if(notes?.trim()){
            formData.append("notes", notes.trim());
        }

        const response = await api.post("/api/vendors/verification-documents", formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response.data;
    },
    deleteDocument: async (documentId) => {
        const response = await api.delete(`/app/vendors/verification-documents/${documentId}`);
        return response.data;
    },
};

export default vendorVerificationService;