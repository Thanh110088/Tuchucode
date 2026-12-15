import React from "react";
import LoadingTextCommon from "@components/LoadingTextCommon/LoadingTextCommon";
import style from "../../styles.module.scss";
function LoadingCart() {
    const { loadingCart } = style;
    return (
        <div className={loadingCart}>
            <LoadingTextCommon />
        </div>
    );
}

export default LoadingCart;
