import React from "react";
import styles from "./styles.module.scss";
import classNames from "classnames";
function MyButton({ content, className, isPrimary = true, ...props }) {
    const { btn, primaryBtn, secondaryBtn } = styles;
    return (
        <button
            {...props}
            className={classNames(btn, className, {
                [primaryBtn]: isPrimary,
                [secondaryBtn]: !isPrimary,
            })}
        >
            {content}
        </button>
    );
}

export default MyButton;
