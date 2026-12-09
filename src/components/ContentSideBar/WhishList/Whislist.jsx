import HeaderSideBar from "../components/HeaderSideBar/HeaderSideBar";
import { FaRegHeart } from "react-icons/fa";
import style from "./styles.module.scss";
import MyButton from "../../Button/Button";
import ItemProduct from "../components/ItemProduct/ItemProduct";
function Whislist() {
    const { container, boxItem, btnButton, boxBtn } = style;
    return (
        <div className={container}>
            <div className={boxItem}>
                <HeaderSideBar
                    icon={<FaRegHeart />}
                    title={"Whislist"}
                    style={{ fontSize: "30px" }}
                />
                <ItemProduct />
            </div>
            <div className={boxBtn}>
                <MyButton content={"VIEW WHISHLIST"} className={btnButton} />
                <MyButton
                    content={"ADD ALL TO CART"}
                    className={btnButton}
                    isPrimary={false}
                />
            </div>
        </div>
    );
}

export default Whislist;
