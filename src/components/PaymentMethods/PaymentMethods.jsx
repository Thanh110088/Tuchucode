import React from "react";
import style from "./styles.module.scss";

function PaymentMethods() {
    const { containerMethod, titleMethod, boxImgMethod, textSecure } = style;
    const srcMethods = [
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/visa.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/master-card.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/paypal.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/american-express.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/maestro.jpeg",
        "https://xstore.8theme.com/elementor2/marseille04/wp-content/themes/xstore/images/woocommerce/payment-icons/bitcoin.jpeg",
    ];
    return (
        <>
            <div className={containerMethod}>
                <div className={titleMethod}>
                    Guranteed <span style={{ color: " #2e7d32" }}>safe</span>{" "}
                    checkout!
                </div>
                <div className={boxImgMethod}>
                    {srcMethods.map((item, index) => {
                        return <img src={item} alt={item} key={index} />;
                    })}
                </div>
            </div>
            <div className={textSecure}>Your Payment is 100% Secure</div>
        </>
    );
}

export default PaymentMethods;
