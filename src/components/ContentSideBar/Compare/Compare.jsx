import style from "./styles.module.scss";
import HeaderSideBar from "../components/HeaderSideBar/HeaderSideBar";
import { PiShoppingCartThin } from "react-icons/pi";
import { TfiReload } from "react-icons/tfi";
import { CiHeart } from "react-icons/ci";
import ItemProduct from "../components/ItemProduct/ItemProduct";
import MyButton from "../../Button/Button";

function Compare() {
    const { container, boxContent, btnButton } = style;
    return (
        <div className={container}>
            <div className={boxContent}>
                <HeaderSideBar icon={<TfiReload />} title={"COmPARE"} />
                <ItemProduct />
            </div>
            <div>
                <MyButton content={"VIEW COMPARE"} className={btnButton} />
            </div>
        </div>
    );
}

export default Compare;
