import React from "react";
import style from "../../styles.module.scss";
import cls from "classnames";
function Stepper({ number, content, isDisable }) {
    const {
        stepper,
        stepNumber,
        stepName,
        after,
        isDisableNumber,
        isDisableText,
    } = style;
    return (
        <div className={stepper}>
            <div
                className={cls(stepNumber, {
                    [isDisableNumber]: isDisable,
                    [isDisableText]: isDisable,
                })}
            >
                {number}
            </div>
            <div
                className={cls(stepName, {
                    [isDisableText]: isDisable,
                })}
            >
                {content}
            </div>
        </div>
    );
}

export default Stepper;
