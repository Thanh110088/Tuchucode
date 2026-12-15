import style from "./styles.module.scss";
import HeaderSideBar from "../components/HeaderSideBar/HeaderSideBar";
import { PiShoppingCartThin } from "react-icons/pi";
import ItemProduct from "../components/ItemProduct/ItemProduct";
import MyButton from "../../Button/Button";
import { useContext } from "react";
import cls from "classnames";
import { SideBarContext } from "@contexts/SideBar";
import LoadingTextCommon from "@components/LoadingTextCommon/LoadingTextCommon";
import { useNavigate } from "react-router-dom";

function Cart() {
    const { listProduct, isLoading, setIsOpen } = useContext(SideBarContext);
    const {
        container,
        boxContent,
        btnButton,
        boxTotal,
        boxBtn,
        boxEmpty,
        isEmpty,
        textEmpty,
        boxBtnEmpty,
    } = style;
    const navigate = useNavigate();
    const handleReturnToShop = () => {
        navigate("/shop");
        setIsOpen(false);
    };
    const handleViewCart = () => {
        navigate("/cart");
        setIsOpen(false);
    };
    const subTotal = listProduct.reduce((acc, item) => {
        return acc + item.total;
    }, 0);
    return (
        <div
            className={cls(container, {
                [isEmpty]: !listProduct.length,
            })}
        >
            <HeaderSideBar icon={<PiShoppingCartThin />} title={"Cart"} />

            {listProduct.length ? (
                <>
                    <div className={boxContent}>
                        {isLoading ? (
                            <LoadingTextCommon />
                        ) : (
                            listProduct.map((item) => (
                                <ItemProduct
                                    key={item.productId}
                                    src={item.images?.[0] || "t"}
                                    nameProduct={item.name}
                                    priceProduct={item.price}
                                    skuProduct={item.sku}
                                    sizeProduct={item.size}
                                    quantityProduct={item.quantity}
                                    productId={item.productId}
                                    userId={item.userId}
                                />
                            ))
                        )}
                    </div>{" "}
                    <div>
                        <div className={boxTotal}>
                            <p>SUBTOTAL:</p>
                            <p>${subTotal.toFixed(2)}</p>
                        </div>
                        <div className={boxBtn}>
                            <MyButton
                                content={"VIEW CART"}
                                className={btnButton}
                                onClick={handleViewCart}
                            />
                            <MyButton
                                content={"CHECK OUT"}
                                className={btnButton}
                                isPrimary={false}
                            />
                        </div>
                    </div>
                </>
            ) : (
                <div className={boxEmpty}>
                    <div className={textEmpty}>No products in the cart</div>
                    <MyButton
                        content={"RETURN TO SHOP"}
                        className={boxBtnEmpty}
                        onClick={handleReturnToShop}
                    />
                </div>
            )}
        </div>
    );
}

export default Cart;
