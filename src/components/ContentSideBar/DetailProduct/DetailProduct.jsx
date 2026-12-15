import React, { useContext, useState } from "react";
import style from "./styles.module.scss";
import SliderCommon from "../../SliderCommon/SliderCommon";
import { SideBarContext } from "@contexts/SideBar";
import MyButton from "../../Button/Button";
import SelectBox from "../../../pages/OurShop/components/SelectBox";
import { GiShoppingCart } from "react-icons/gi";
import { CiHeart } from "react-icons/ci";
import { TfiReload } from "react-icons/tfi";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import cls from "classnames";
import Cookies from "js-cookie";
import { addProductToCart } from "@apis/cartService";
function DetailProduct() {
    const {
        detailProduct,
        setIsOpen,
        setType,
        handleGetListProductCart,
        isLoading,
        setIsLoading,
    } = useContext(SideBarContext);
    const {
        container,
        title,
        price,
        description,
        sizeChooses,
        size,
        sizeItem,
        boxAddToCart,
        boxOr,
        line,
        boxSelect,
        boxAddOther,
        boxFooter,
        active,
        boxClear,
    } = style;
    const [sizeChoose, setSizeChoose] = useState("");
    const [quantity, setQuantity] = useState(1);
    const handleGetSize = (size) => {
        setSizeChoose(size);
    };
    const handleClear = () => {
        setSizeChoose("");
    };
    const handleGetQuantity = (value) => {
        setQuantity(value);
    };
    const userId = Cookies.get("id");
    const handleAddToCart = () => {
        if (!sizeChoose) {
            alert("Please choose a size");
            return;
        }
        const data = {
            productId: detailProduct._id,
            size: sizeChoose,
            quantity: quantity,
            isMultiple: true,
            userId: userId,
        };
        setIsLoading(true);
        setIsOpen(false);
        addProductToCart(data)
            .then((res) => {
                handleGetListProductCart(userId, "cart");
                setIsOpen(true);
                setType("cart");
            })
            .catch((err) => {
                setIsLoading(false);
                console.log(err);
            });
    };
    const showOptions = [
        { label: "1", value: "1" },
        { label: "2", value: "2" },
        { label: "3", value: "3" },
        { label: "4", value: "4" },
        { label: "5", value: "5" },
        { label: "6", value: "6" },
        { label: "7", value: "7" },
    ];
    return (
        <>
            <div className={container}>
                <SliderCommon data={detailProduct?.images} />
                <div className={title}>{detailProduct?.name}</div>
                <div className={price}>${detailProduct?.price.toFixed(2)}</div>
                <div className={description}>{detailProduct?.description}</div>
                <div className={size}>
                    <div className={sizeChooses}>
                        Size:
                        {sizeChoose ? (
                            <span style={{ color: "red" }}>{sizeChoose}</span>
                        ) : (
                            <span>Choose a size</span>
                        )}
                    </div>
                    {detailProduct?.size.map((item, index) => (
                        <span
                            key={index}
                            className={cls(sizeItem, {
                                [active]: sizeChoose === item?.name,
                            })}
                            onClick={() => handleGetSize(item?.name)}
                        >
                            {item.name}
                        </span>
                    ))}
                </div>
                {sizeChoose && (
                    <div
                        className={boxClear}
                        onClick={handleClear}
                        style={{
                            cursor: "pointer",
                            marginTop: "10px",
                        }}
                    >
                        Clear
                    </div>
                )}
                <div className={boxAddToCart}>
                    <SelectBox
                        options={showOptions}
                        defaultValue={quantity}
                        getValue={(value) => handleGetQuantity(value)}
                    />
                    <MyButton
                        content={
                            <div>
                                <GiShoppingCart />
                                Add to cart
                            </div>
                        }
                        onClick={handleAddToCart}
                    />
                </div>
                <div className={boxOr}>
                    <div className={line} />
                    <div>Or</div>
                    <div className={line} />
                </div>
                <MyButton
                    content={
                        <div>
                            <GiShoppingCart />
                            SELECT OPTION
                        </div>
                    }
                    className={boxSelect}
                />
                <div className={boxAddOther}>
                    <TfiReload style={{ fontSize: "21px" }} />
                    <div>Add to compare</div>
                </div>
                <div className={boxAddOther}>
                    <CiHeart style={{ fontSize: "26px" }} />
                    <div>Add to whishlist</div>
                </div>
                <div className={boxFooter}>
                    SKU : <span>12349</span>
                </div>
                <div className={boxFooter}>
                    Category : <span>Pull over</span>
                </div>
                <div className={boxFooter}>
                    Estimate day : <span>3-5 days</span>
                </div>
                <div className={boxFooter}>
                    Share :{" "}
                    <span>
                        <FaFacebookF />
                    </span>
                    <span>
                        <FaXTwitter />
                    </span>
                </div>
            </div>
        </>
    );
}

export default DetailProduct;
