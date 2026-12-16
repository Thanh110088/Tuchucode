import React, { useState } from "react";
import ReactImageMagnifier from "simple-image-magnifier/react";
import MyHeader from "@components/Header/Header";
import MainLayout from "@components/Layout/Layout";
import style from "./styles.module.scss";
import MyButton from "@components/Button/Button";
import { CiHeart } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import PaymentMethods from "@components/PaymentMethods/PaymentMethods";
import AccordionMenu from "@components/AccordionMenu/AccordionMenu";
import Information from "./components/Information";
import Review from "./components/Review";
import Productitem from "../../components/ProductItem/ProductItem";
import SliderCommon from "../../components/SliderCommon/SliderCommon";
import cls from "classnames";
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
        active,
        disabled,
        clear,
        activeDisabled,
    } = style;
    const [quantity, setQuantity] = useState(1);
    const [siseChoose, setSizeChoose] = useState("");
    const handleSideChoose = (size) => {
        setSizeChoose(size);
    };
    const handleClearSize = () => {
        setSizeChoose("");
    };
    const handleIncrement = () => {
        setQuantity((prev) => prev + 1);
    };
    const handleDecrement = () => {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    };

    const tempData = [
        {
            image: "https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg",
            name: "Product 1",
            price: "$100",
            size: [{ name: "L", value: "L" }],
        },
        {
            image: "https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg",
            name: "Product 2",
            price: "$200",
            size: [{ name: "M", value: "M" }],
        },
        {
            image: "https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg",
            name: "Product 3",
            price: "$300",
            size: [{ name: "S", value: "S" }],
        },
        {
            image: "https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg",
            name: "Product 3",
            price: "$300",
            size: [{ name: "S", value: "S" }],
        },
    ];
    const [menuSelected, setMenuSelected] = useState(1);
    const dataAccordionMenu = [
        {
            id: 1,
            titleMenu: "ADDITIONAL INFORMATION",
            contentJsx: <Information />,
        },
        {
            id: 2,
            titleMenu: "REVIEWS (0)",
            contentJsx: <Review />,
        },
    ];
    const dataImage = [
        "https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg",
        "https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg",
        "https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg",
        "https://xstore.b-cdn.net/elementor2/marseille04/wp-content/uploads/sites/2/2022/12/Image-17.1-min.jpg",
    ];
    const renderImage = (src) => {
        return (
            <ReactImageMagnifier
                srcPreview={src}
                srcOriginal={src}
                width={295}
                height={350}
                className='max-w-xs bg-gray-200 rounded-lg md:max-w-none max-h-80 md:max-h-none'
                objectFit='contain'
            />
        );
    };
    const handleSetMenuSelected = (id) => {
        setMenuSelected((prevSelected) => (prevSelected === id ? null : id));
    };

    return (
        <div>
            <MyHeader title='Detail Product' />
            <MainLayout>
                <div className={container}>
                    <div className={navigateSection}>
                        <div>Home {">"}</div>
                        <div>{"<"} Return to previous page </div>
                    </div>
                    <div className={contentSection}>
                        <div className={imageBox}>
                            {dataImage.map((item, index) => {
                                return (
                                    <div key={index}>{renderImage(item)}</div>
                                );
                            })}
                        </div>
                        <div className={inforBox}>
                            <h1>Title</h1>
                            <p className={price}>$12822.44</p>
                            <p className={description}>kajgfadfgdajfgfdhf</p>
                            <div>
                                <p>Size: {siseChoose}</p>
                            </div>

                            <div className={boxSize}>
                                <div
                                    className={cls(size, {
                                        [active]: siseChoose === "S",
                                    })}
                                    onClick={() => handleSideChoose("S")}
                                >
                                    S
                                </div>
                                <div
                                    className={cls(size, {
                                        [active]: siseChoose === "M",
                                    })}
                                    onClick={() => handleSideChoose("M")}
                                >
                                    M
                                </div>
                                <div
                                    className={cls(size, {
                                        [active]: siseChoose === "L",
                                    })}
                                    onClick={() => handleSideChoose("L")}
                                >
                                    L
                                </div>
                            </div>
                            {siseChoose && (
                                <div
                                    className={clear}
                                    onClick={handleClearSize}
                                >
                                    Clear
                                </div>
                            )}
                            <div className={functionInfor}>
                                <div className={incrementAmount}>
                                    <div onClick={handleDecrement}>-</div>
                                    <div>{quantity}</div>
                                    <div onClick={handleIncrement}>+</div>
                                </div>
                                <div className={btn}>
                                    <MyButton
                                        content={"ADD TO CART"}
                                        customClassName={
                                            !siseChoose && activeDisabled
                                        }
                                    />
                                </div>
                            </div>
                            <div className={orSection}>
                                <div></div>
                                <span>OR</span>
                                <div></div>
                            </div>
                            <div className={btn}>
                                <MyButton
                                    content={"BUY NOW"}
                                    customClassName={
                                        !siseChoose && activeDisabled
                                    }
                                />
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
                            {dataAccordionMenu.map((item, index) => {
                                return (
                                    <AccordionMenu
                                        key={index}
                                        titleMenu={item.titleMenu}
                                        contentJsx={item.contentJsx}
                                        onClick={() =>
                                            handleSetMenuSelected(item.id)
                                        }
                                        isSelected={menuSelected === item.id}
                                    />
                                );
                            })}
                        </div>
                    </div>
                    <div>
                        <h2>Related product</h2>
                        <SliderCommon
                            data={tempData}
                            isProductItem={true}
                            slideShow={4}
                        />
                    </div>
                </div>
            </MainLayout>
        </div>
    );
}

export default DetailProduct;
