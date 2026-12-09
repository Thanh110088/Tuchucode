import React from "react";
import style from "./styles.module.scss";
function ItemProduct() {
    const { container, boxContent, title, price, size } = style;
    return (
        <div className={container}>
            <img
                src='https://xstore.8theme.com/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-16.1-min.jpg'
                alt='img'
            />
            <div className={boxContent}>
                <div className={title}>title of product</div>
                <div className={size}>Size:99</div>
                <div className={price}>$119.99</div>
                <div className={price}>SKU:12345</div>
            </div>
        </div>
    );
}

export default ItemProduct;
