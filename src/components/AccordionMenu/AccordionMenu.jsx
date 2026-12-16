import React, { useState } from "react";
import style from "./styles.module.scss";
import cls from "classnames";
import { IoIosArrowDown } from "react-icons/io";
import { TfiLayoutLineSolid } from "react-icons/tfi";
function AccordionMenu({ titleMenu, contentJsx, onClick, isSelected }) {
    const {
        container,
        title,
        activeTitle,
        contentMenu,
        isActive,
        borderBottom,
    } = style;
    const handleAccordionClick = () => {
        onClick();
    };
    return (
        <div className={container}>
            <div
                className={cls(title, {
                    [activeTitle]: isSelected,
                })}
                onClick={handleAccordionClick}
            >
                {isSelected ? <TfiLayoutLineSolid /> : <IoIosArrowDown />}{" "}
                {titleMenu}
            </div>
            <div
                className={cls(contentMenu, {
                    [isActive]: isSelected,
                    [borderBottom]: isSelected,
                })}
            >
                {contentJsx}
            </div>
        </div>
    );
}

export default AccordionMenu;
