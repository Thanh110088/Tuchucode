import React, { useEffect, useRef, useState } from "react";

import style from "./styles.module.scss";
import MyButton from "../Button/Button";
import useTranslateXImage from "../../hooks/useTranslateXImage";

function SaleHomePage() {
    const { container, boxContent, boxBtn, des, title, boxImage } = style;
    const { translateXPosition } = useTranslateXImage();
    return (
        <div>
            <div className={container}>
                <div
                    className={boxImage}
                    style={{
                        transform: `translateX(-${translateXPosition}px)`,
                        transition: "transform 0.6s ease ",
                    }}
                >
                    <img
                        src='https://xstore.8theme.com/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image_1.jpeg'
                        alt='images1'
                    />
                </div>
                <div className={boxContent}>
                    <h2 className={title}>Sale of the year</h2>
                    <p className={des}>
                        Libero sed faucibus facilisis fermentum. Est nibh sed
                        massa sodales.
                    </p>
                    <MyButton
                        className={boxBtn}
                        content='Read more'
                        isPrimary={false}
                    />
                </div>
                <div
                    className={boxImage}
                    style={{
                        transform: `translateX(${translateXPosition}px)`,
                        transition: "transform 0.6s ease ",
                    }}
                >
                    <img
                        src='https://xstore.8theme.com/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image_2.jpeg'
                        alt=''
                    />
                </div>
            </div>
        </div>
    );
}

export default SaleHomePage;
