import api from "./axios";

export const predictSettlement = async (data) => {

    const response = await api.post(
        "/settlement/predict",
        data
    );

    return response.data;

};