import api from "./api";

const orderService = {
getMyOrders: async () => {
    const response = await api.get("/api/orders/my-orders");
    return response.data;
},

getById: async (orderId) => {
    const response = await api.get('/api/orders/${orderId}');
    return response.data;
}
};

export default orderService;