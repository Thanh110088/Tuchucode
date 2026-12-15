import { createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getCart } from "@apis/cartService";
export const SideBarContext = createContext();
export const SideBarProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [type, setType] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [listProduct, setListProduct] = useState([]);
    const [detailProduct, setDetailProduct] = useState(null);
    const userId = Cookies.get("id");
    const handleGetListProductCart = (userId, type) => {
        if (userId && type === "cart") {
            setIsLoading(true);
            getCart(Cookies.get("id"))
                .then((res) => {
                    setIsLoading(false);
                    setListProduct(res?.data?.data || []);
                })
                .catch((err) => {
                    setIsLoading(false);
                    setListProduct([]);
                });
        }
    };
    useEffect(() => {
        const userId = Cookies.get("id");
        if (userId) {
            handleGetListProductCart(userId, "cart");
        }
    }, []);
    return (
        <SideBarContext.Provider
            value={{
                userId,
                isOpen,
                setIsOpen,
                type,
                setType,
                isLoading,
                handleGetListProductCart,
                listProduct,
                setIsLoading,
                detailProduct,
                setDetailProduct,
            }}
        >
            {children}
        </SideBarContext.Provider>
    );
};
