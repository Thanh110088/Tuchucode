import { createContext, useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getInfor } from "../apis/authService";

export const StoreContext = createContext();

function StoreProvider({ children }) {
    const [userInfo, setUserInfor] = useState(null);
    const Id = Cookies.get("id");

    const [userId, setUserId] = useState(Id);
    const handleLogout = () => {
        Cookies.remove("token");
        Cookies.remove("refreshToken");
        Cookies.remove("id");
        setUserInfor(null);
        window.location.reload();
    };
    useEffect(() => {
        if (userId) {
            getInfor(userId)
                .then((res) => {
                    setUserInfor(res.data?.data);
                })
                .catch((err) => {
                    console.log(err);
                });
        }
    }, [userId]);

    return (
        <StoreContext.Provider value={{ userInfo, handleLogout, setUserId }}>
            {children}
        </StoreContext.Provider>
    );
}

export default StoreProvider;
