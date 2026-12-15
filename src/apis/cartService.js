import axiosClient from "./axiosClient";
import Cookies from "js-cookie";
const addProductToCart = (body) => {
    return axiosClient.post(`/cart`, body);
};
const getCart = (userId) => {
    return axiosClient.get(`/cart/${userId}`);
};
const deleteItem = (body) => {
    return axiosClient.delete("/cart/deleteItem", { data: body });
};
const deleteCart = (body) => {
    return axiosClient.delete(`/cart/delete`, { data: body });
};
export { addProductToCart, getCart, deleteItem, deleteCart };
