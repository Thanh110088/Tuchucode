import axiosClient from "./axiosClient";

const getProducts = async (params) => {
    const res = await axiosClient.get("/product", { params });
    return res.data;
};
const getDetailProducts = async (id) => {
    const res = await axiosClient.get(`/product/${id}`);
    return res.data;
};
const getRealtedProducts = async (id) => {
    const res = await axiosClient.get(`/related-products/${id}`);
    return res.data;
};
export { getProducts, getDetailProducts, getRealtedProducts };
