import React, { useContext } from "react";
import style from "./styles.module.scss";
import { SideBarContext } from "@contexts/SideBar";
import classNames from "classnames";
import { IoMdClose } from "react-icons/io";
import Login from "../ContentSideBar/Login/Login";
import Compare from "../ContentSideBar/Compare/Compare";
import Whislist from "../ContentSideBar/WhishList/Whislist";
import Cart from "../ContentSideBar/Cart/Cart";

import DetailProduct from "../ContentSideBar/DetailProduct/DetailProduct";

function SideBar() {
    const { container, overlay, sideBar, slideBar, boxIcon } = style;
    const { isOpen, setIsOpen, type, setType } = useContext(SideBarContext);
    const handleToogle = () => {
        setIsOpen(false);
    };

    const handleRenderContent = () => {
        switch (type) {
            case "login":
                return <Login />;
            case "compare":
                return <Compare />;
            case "whishlist":
                return <Whislist />;
            case "cart":
                return <Cart />;
            case "detail":
                return <DetailProduct />;
            default:
                break;
        }
    };

    return (
        <div className={container}>
            <div
                className={classNames({
                    [overlay]: isOpen,
                })}
                onClick={handleToogle}
            ></div>
            <div
                className={classNames(sideBar, {
                    [slideBar]: isOpen,
                })}
            >
                {isOpen && (
                    <div className={boxIcon} onClick={handleToogle}>
                        <IoMdClose />
                    </div>
                )}
                {handleRenderContent()}
            </div>
        </div>
    );
}

export default SideBar;
