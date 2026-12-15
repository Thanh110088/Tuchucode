import React from "react";
import { LuLoaderCircle } from "react-icons/lu";
import style from "./styles.module.scss";
function LoadingTextCommon() {
    const { loading } = style;
    return (
        <div>
            <LuLoaderCircle className={loading} />
        </div>
    );
}

export default LoadingTextCommon;
