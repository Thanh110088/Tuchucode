import React, { useContext } from "react";
import style from "../../styles.module.scss";
import MyButton from "@components/Button/Button";
import cls from "classnames";
import { SideBarContext } from "@contexts/SideBar";
import LoadingCart from "../LoadingCart/LoadingCart";
import PaymentMethods from "@components/PaymentMethods/PaymentMethods";
function CartSumary() {
    const {
        containerSumary,
        after,
        title,
        boxTotal,
        total,
        subTotal,
        price,
        btn,
        containerMethod,
        titleMethod,
        boxImgMethod,
        textSecure,
        loadingTotal,
    } = style;
    const { listProduct, isLoading } = useContext(SideBarContext);
    const srcMethods = [
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/visa.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/master-card.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/paypal.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/american-express.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/maestro.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/bitcoin.jpeg",
    ];
    const totalPrice = listProduct.reduce((acc, item) => {
        return acc + item.total;
    }, 0);

    return (
        <>
            <div className={containerSumary}>
                <div className={title}>CartTotal</div>
                <div className={after}></div>
                <div className={cls(boxTotal, subTotal)}>
                    <div>SubTotal</div>
                    <div className={price}>${totalPrice.toFixed(2)}</div>
                </div>
                <div className={cls(boxTotal, total)}>
                    <div>Total</div>
                    <div className={price}>${totalPrice.toFixed(2)}</div>
                </div>

                <MyButton content={"PROCEED TO CHECKOUT"} className={btn} />
                <MyButton content={"CONTINUE TO SHOPPING"} className={btn} />
                {isLoading && (
                    <div className={loadingTotal}>
                        <LoadingCart />
                    </div>
                )}
            </div>

            <PaymentMethods />
        </>
    );
}

export default CartSumary;
