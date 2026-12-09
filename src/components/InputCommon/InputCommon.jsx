import React, { useState } from "react";
import styles from "./styles.module.scss";
import { FaRegEyeSlash } from "react-icons/fa";
import { PiEyesLight } from "react-icons/pi";
import { is } from "zod/v4/locales";
function InputCommon({ label, type, isRequired = false, id, form, ...props }) {
    const [showPassword, setShowPassWord] = useState(false);

    const { container, labelInput, boxInput, boxIcon, errMsg } = styles;

    const isPassword = type === "password" && showPassword ? "text" : type;

    const handleShowPassword = () => {
        setShowPassWord(!showPassword);
    };

    const messageError = form?.formState?.errors?.[id]?.message;
    const isErr = Boolean(messageError);
    return (
        <div className={container}>
            <div className={labelInput}>
                {label}
                {isRequired && <span>*</span>}
            </div>

            <div className={boxInput}>
                <input
                    id={id}
                    {...props}
                    {...(form ? form.register(id) : {})}
                    type={isPassword}
                />
                {type === "password" && (
                    <span className={boxIcon} onClick={handleShowPassword}>
                        {showPassword ? <FaRegEyeSlash /> : <PiEyesLight />}
                    </span>
                )}
                {isErr && <div className={errMsg}>{messageError}</div>}
            </div>
        </div>
    );
}

export default InputCommon;
