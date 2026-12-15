import React from "react";
import MyHeader from "@components/Header/Header";
import MainLayout from "@components/Layout/Layout";
import style from "./styles.module.scss";
import MyButton from "@components/Button/Button";
import { CiHeart } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import PaymentMethods from "../../components/PaymentMethods/PaymentMethods";
function DetailProduct() {
    const {
        container,
        navigateSection,
        contentSection,
        imageBox,
        inforBox,
        price,
        description,
        titleSize,
        boxSize,
        size,
        functionInfor,
        btn,
        incrementAmount,
        orSection,
        addFunction,
        infor,
    } = style;
    return (
        <div>
            <MyHeader title='Detail Product' />
            <MainLayout>
                <div className={container}>
                    <div className={navigateSection}>
                        <div>Home {">"}</div>
                        <div>{"<"} Return to previous page </div>
                        ffffff
                    </div>
                    <div className={contentSection}>
                        <div className={imageBox}>
                            <img
                                src='https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg'
                                alt=''
                            />
                            <img
                                src='https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg'
                                alt=''
                            />
                            <img
                                src='https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg'
                                alt=''
                            />
                            <img
                                src='https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg'
                                alt=''
                            />
                        </div>
                        <div className={inforBox}>
                            <h1>Title</h1>
                            <p className={price}>$12822.44</p>
                            <p className={description}>kajgfadfgdajfgfdhf</p>
                            <p className={titleSize}>Size</p>
                            <div className={boxSize}>
                                <div className={size}>L</div>
                                <div className={size}>L</div>
                                <div className={size}>L</div>
                            </div>

                            <div className={functionInfor}>
                                <div className={incrementAmount}>
                                    <div>-</div>
                                    <div>1</div>
                                    <div>+</div>
                                </div>
                                <div className={btn}>
                                    <MyButton content={"ADD TO CART"} />
                                </div>
                            </div>

                            <div className={orSection}>
                                <div></div>
                                <span>OR</span>
                                <div></div>
                            </div>

                            <div className={btn}>
                                <MyButton content={"BUY NOW"} />
                            </div>

                            <div className={addFunction}>
                                <div>
                                    <CiHeart size={20} />
                                </div>
                                <div>
                                    <TfiReload size={20} />
                                </div>
                            </div>
                            <PaymentMethods />
                            <div className={infor}>
                                <div>
                                    Brand:<span>Brand03</span>
                                </div>
                                <div>
                                    SKU:<span>87654</span>
                                </div>
                                <div>
                                    Category:<span>Nen</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </MainLayout>
        </div>
    );
}

export default DetailProduct;
