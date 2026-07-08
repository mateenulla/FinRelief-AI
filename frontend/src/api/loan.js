import api from "./axios";

export const getLoans = async () => {
    const res = await api.get("/loan/all");
    return res.data;
};

export const addLoan = async (loan) => {
    const res = await api.post("/loan/add", loan);
    return res.data;
};

export const deleteLoan = async (id) => {
    const res = await api.delete(`/loan/delete/${id}`);
    return res.data;
};