import axiosClient from "./axiosClient";
const register = async (body) => {
    return axiosClient.post("/register", body);
};
const signIn = (body) => {
    return axiosClient.post("/login", body);
};
const getInfor = (userId) => {
    return axiosClient.get(`/user/info/${userId}`);
};
export { register, signIn, getInfor };
