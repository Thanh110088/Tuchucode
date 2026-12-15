import BoxIcon from "./BoxIcon/BoxIcon";
import { dataBoxIcon, dataMenu } from "./constants";
import Menu from "./Menu/Menu";
import styles from "./styles.module.scss";
import { PiShoppingCartThin } from "react-icons/pi";
import { TfiReload } from "react-icons/tfi";
import { CiHeart } from "react-icons/ci";
import classNames from "classnames";

import useScrollHandling from "@hooks/useScrollHandling";
import { useContext, useEffect, useState } from "react";
import { SideBarContext } from "@contexts/SideBar";
import { StoreContext } from "@contexts/StoreProvider";
function MyHeader() {
    const [isActive, setIsActive] = useState(false);
    const { scrollPosition } = useScrollHandling();
    const { setIsOpen, setType, listProduct } = useContext(SideBarContext);

    const handleOpenSideBar = (type) => {
        setIsOpen(true);
        setType(type);
    };
    useEffect(() => {
        if (scrollPosition >= 80) {
            setIsActive(true);
        } else {
            setIsActive(false);
        }
    }, [scrollPosition]);

    const {
        container,
        containerHeader,
        containerRight,
        containerLeft,
        containerIcon,
        containerMenu,
        topHeader,
        fixedHeader,
        boxCart,
        quantity,
    } = styles;

    return (
        <>
            <div
                className={classNames(container, topHeader, {
                    [fixedHeader]: isActive,
                })}
            >
                <div className={containerHeader}>
                    <div className={containerLeft}>
                        <div className={containerIcon}>
                            {dataBoxIcon.map((item) => {
                                return (
                                    <BoxIcon
                                        key={item.type}
                                        type={item.type}
                                        href={item.ref}
                                    />
                                );
                            })}
                        </div>
                        <div className={containerMenu}>
                            {dataMenu.slice(0, 3).map((item) => {
                                return (
                                    <Menu
                                        key={item.content}
                                        content={item.content}
                                        href={item.ref}
                                        setIsOpen={setIsOpen}
                                    />
                                );
                            })}
                        </div>
                    </div>
                    <div>LOGO</div>
                    <div className={containerRight}>
                        <div className={containerMenu}>
                            {dataMenu.slice(3, dataMenu.length).map((item) => {
                                return (
                                    <Menu
                                        key={item.content}
                                        content={item.content}
                                        href={item.ref}
                                        setIsOpen={setIsOpen}
                                    />
                                );
                            })}
                        </div>
                        <div className={containerIcon}>
                            <TfiReload
                                style={{ fontSize: "18px" }}
                                onClick={() => handleOpenSideBar("compare")}
                            />
                            <CiHeart
                                style={{ fontSize: "25px" }}
                                onClick={() => handleOpenSideBar("whishlist")}
                            />
                            <div className={boxCart}>
                                <PiShoppingCartThin
                                    style={{ fontSize: "25px" }}
                                    onClick={() => handleOpenSideBar("cart")}
                                />
                                <div className={quantity}>
                                    {listProduct.length}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default MyHeader;
