import api from "./axios";

export const getDashboardSummary = async () => {
    const response = await api.get("/dashboard/summary");
    return response.data;
};

export const getFinancialHealth = async () => {
    const response = await api.get("/ai/financial-health");
    return response.data;
};