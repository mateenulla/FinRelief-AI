import api from "./axios";

export const getFinancialHealth = async () => {

    const response = await api.get(
        "/financial-health"
    );

    return response.data;

};