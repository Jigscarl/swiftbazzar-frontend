import api from "./api";

const addressService = {
    getAll: async () => {
        const response = await api.get("/api/customers/addresses");
         return response.data;
    },
    getById: async (addressId) => {
        const response = await api.get(`/api/customers/addresses/${addressId}`);
        return response.data
    },

    create: async (addressData) => {
        const response = await api.post("/api/customers/addresses", addressData);
        return response.data;
    },

    update: async (addressId, addressData) => {
        const response = await api.put(`/api/customers/addresses/${addressId}`, addressData);
        return response.data;
    },

    setDefault: async (addressId) => {
        const response = await api.patch(`/api/customers/addresses/${addressId}/default`);
        return response.data;
    },

    delete: async (addressId) => {
        const response = await api.delete(`/api/customers/addresses/${addressId}`);
        return response.data
    },
};

export default addressService;