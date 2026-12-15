import React from "react";
import style from "../../styles.module.scss";
import Stepper from "./Stepper";

function Steps() {
    const { containerSteps, steps, after, textNoti } = style;
    const dataSteps = [
        { number: "1", content: "Shoping cart" },
        { number: "2", content: "Checkout" },
        { number: "3", content: "order status" },
    ];
    return (
        <div className={containerSteps}>
            <div className={steps}>
                {dataSteps.map((item, index) => {
                    return (
                        <>
                            <Stepper
                                key={index}
                                number={item.number}
                                content={item.content}
                                isDisable={index !== 0}
                            />
                            {index !== dataSteps.length - 1 && (
                                <div className={after}></div>
                            )}
                        </>
                    );
                })}
            </div>

            <div className={textNoti}>
                you are out of the time!.Ckeckout now to avoid loosing your
                order
            </div>
        </div>
    );
}

export default Steps;
