import React, { useContext } from "react";
import style from "../../styles.module.scss";
import CartTable from "./CartTable";
import { SideBarContext } from "@contexts/SideBar";
import CartSumary from "./CartSumary";
import MyButton from "@components/Button/Button";
import { addProductToCart } from "@apis/cartService";
import { deleteCart, deleteItem } from "../../../../apis/cartService";
import { IoCartOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

function Contents() {
    const {
        listProduct,
        handleGetListProductCart,
        isLoading,
        setIsLoading,
        userId,
    } = useContext(SideBarContext);
    const {
        containerContents,
        btnDeleteCart,
        boxFooter,
        boxCoupon,
        boxEmptyCart,
        titleEmpty,
        boxBtnEmpty,
    } = style;
    const navigate = useNavigate();
    const handleReplaceQuantity = (data) => {
        setIsLoading(true);
        addProductToCart(data)
            .then((res) => {
                handleGetListProductCart(data.userId, "cart");
                setIsLoading(false);
            })
            .catch((err) => {
                console.error("Error adding product to cart:", err);
                setIsLoading(false);
            });
    };
    const handleDeleteItemCart = (data) => {
        setIsLoading(true);
        deleteItem(data)
            .then((res) => {
                setIsLoading(false);
                handleGetListProductCart(data.userId, "cart");
            })
            .catch((err) => {
                setIsLoading(false);
                console.error("Error deleting item from cart:", err);
            });
    };
    const handleDeleteCart = (userId) => {
        setIsLoading(true);
        deleteCart({ userId })
            .then((res) => {
                setIsLoading(false);
                handleGetListProductCart(userId, "cart");
            })
            .catch((err) => {
                setIsLoading(false);
                console.error("Error deleting cart:", err);
            });
    };
    const handleToShop = () => {
        navigate("/shop");
    };

    return (
        <>
            {listProduct.length !== 0 && userId ? (
                <div className={containerContents}>
                    <div>
                        <CartTable
                            listProductCart={listProduct}
                            getData={handleReplaceQuantity}
                            isLoading={isLoading}
                            getDataDelete={handleDeleteItemCart}
                        />
                        <div className={boxFooter}>
                            <div className={boxCoupon}>
                                <input type='text' placeholder='Coupon code' />
                                <MyButton content={"OK"} isPrimary={false} />
                            </div>
                            <div>
                                <MyButton
                                    content={"Clear shopping cart"}
                                    isPrimary={false}
                                    className={btnDeleteCart}
                                    onClick={() => handleDeleteCart(userId)}
                                />
                            </div>
                        </div>
                    </div>
                    <div>
                        <CartSumary />
                    </div>
                </div>
            ) : (
                <div className={boxEmptyCart}>
                    <div>
                        <IoCartOutline
                            style={{ width: "100px", height: "100px" }}
                        />
                    </div>
                    <div className={titleEmpty}>
                        YOUR SHOPPING CART IS EMPTY
                    </div>
                    <div>
                        We invite you to get acquainted with an assortment of
                        our shop. Surely you can find something for yourself!
                    </div>
                    <MyButton
                        className={boxBtnEmpty}
                        content={"RETURN TO SHOP"}
                        isPrimary={true}
                        onClick={() => {
                            handleToShop();
                        }}
                    />
                </div>
            )}
        </>
    );
}

export default Contents;
