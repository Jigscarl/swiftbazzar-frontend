import api from "./api";

const productService = {
    async getFeaturedProducts(){
        const response = await api.get("/api/products/featured");
        return response.data; 
    },

    getProducts: async (params = {}) => {
        const response = await api.get("/api/products", {params,});
        return response.data;
    },

    getProductById: async (id) => {
        const response = await api.get(`/api/products/${id}`);
        return response.data;
    },
};

export default productService;