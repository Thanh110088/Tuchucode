import style from "./styles.module.scss";
import HeaderSideBar from "../components/HeaderSideBar/HeaderSideBar";
import { PiShoppingCartThin } from "react-icons/pi";
import ItemProduct from "../components/ItemProduct/ItemProduct";
import MyButton from "../../Button/Button";

function Cart() {
    const { container, boxContent, btnButton, boxTotal, boxBtn } = style;
    return (
        <div className={container}>
            <div className={boxContent}>
                <HeaderSideBar
                    icon={<PiShoppingCartThin />}
                    title={"COmPARE"}
                />
                <ItemProduct />
            </div>
            <div>
                <div className={boxTotal}>
                    <p>SUBTOTAL:</p>
                    <p>$199.99</p>
                </div>
                <div className={boxBtn}>
                    <MyButton content={"VIEW CART"} className={btnButton} />
                    <MyButton
                        content={"CHECK OUT"}
                        className={btnButton}
                        isPrimary={false}
                    />
                </div>
            </div>
        </div>
    );
}

export default Cart;
