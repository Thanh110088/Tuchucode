import React from "react";
import style from "../styles.module.scss";
import { GoStarFill } from "react-icons/go";
function FormItem({ type, name, isRequired }) {
    const { formItem, boxItemStar, textarea } = style;
    const renderStar = (length) => {
        return Array.from({ length: length }, (_, index) => (
            <GoStarFill key={index} />
        ));
    };
    const renderChildren = ({ type }) => {
        switch (type) {
            case "text":
                return <input type='text' />;
            case "textarea":
                return <textarea className={textarea} rows={10} />;
            case "star":
                return (
                    <div className={boxItemStar}>
                        <div>{renderStar(1)}</div>
                        <div>{renderStar(2)}</div>
                        <div>{renderStar(3)}</div>
                        <div>{renderStar(4)}</div>
                        <div>{renderStar(5)}</div>
                    </div>
                );
        }
    };
    return (
        <div className={formItem}>
            <label htmlFor=''>
                {name}
                {isRequired && <span>*</span>}
            </label>

            {renderChildren({ type })}
        </div>
    );
}

export default FormItem;
