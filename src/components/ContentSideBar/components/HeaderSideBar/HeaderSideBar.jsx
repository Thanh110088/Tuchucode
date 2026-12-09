import React from "react";
import style from "./styles.module.scss";
import { TfiReload } from "react-icons/tfi";
function HeaderSideBar({ icon, title }) {
    const { container } = style;
    return (
        <div className={container}>
            {icon}
            <div>{title}</div>
        </div>
    );
}

export default HeaderSideBar;
