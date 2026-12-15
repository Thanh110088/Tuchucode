import React from "react";
import style from "../styles.module.scss";
import CountdownTimer from "@components/CountDownTimer/CountDownTimer";
import MyButton from "@components/Button/Button";
function Banner() {
    const targetDate = "2026-12-31T23:59:59";
    const { containerBanner, title, btn } = style;
    return (
        <div className={containerBanner}>
            <div>
                <CountdownTimer targetDate={targetDate} />
            </div>
            <div className={title}>The Classics Make A Comback</div>
            <MyButton content={"Buy Now"} className={btn} />
        </div>
    );
}

export default Banner;
