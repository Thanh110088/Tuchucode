import style from "./styles.module.scss";
import eyeIcon from "@icons/svgs/eyeIcon.svg";
import suitIcon from "@icons/svgs/suitIcon.svg";
import heartIcon from "@icons/svgs/heartIcon.svg";
import reloadIcon from "@icons/svgs/reloadIcon.svg";
import MyButton from "../Button/Button";
import cls from "classnames";
import Cookies from "js-cookie";
import { useContext, useState } from "react";
import { ToastContext } from "@contexts/ToastProvider";
import { SideBarContext } from "@contexts/SideBar";
import { addProductToCart } from "../../apis/cartService";
import { useNavigate } from "react-router-dom";
function Productitem({
    src,
    prevSrc,
    name,
    price,
    details,
    isHomePage = true,
    isShowGrid = true,
}) {
    const {
        boxImage,
        showImageWhenHover,
        showFncWhenHover,
        boxIcon,
        title,
        des,
        detail,
        boxSize,
        size,
        textCenter,
        btn,
        containerItem,
        content,
        isActiveSize,
        btnClear,
    } = style;
    const id = Cookies.get("id");
    const { toast } = useContext(ToastContext);
    const {
        setIsOpen,
        setType,
        handleGetListProductCart,
        setDetailProduct,
        listProduct,
    } = useContext(SideBarContext);
    const [sizeChoose, setSizeChoose] = useState("");
    const handleChooseSize = (size) => {
        setSizeChoose(size);
    };
    const handleClearSize = () => {
        setSizeChoose("");
    };
    const navigate = useNavigate();
    const userId = Cookies.get("id");
    const handleAddToCart = () => {
        if (!userId) {
            setIsOpen(true);
            setType("login");
            handleGetListProductCart(Cookies.get("id"), "cart");
            toast.warning("vui long dang nhap de them san pham");
        }
        if (!sizeChoose) {
            toast.warning("vui long chon size de them san pham");
            return;
        }
        console.log(details);
        const data = {
            userId: id,
            productId: details?._id,
            quantity: 1,
            size: sizeChoose,
        };

        addProductToCart(data)
            .then((res) => {
                setIsOpen(true);
                setType("cart");
                handleGetListProductCart(Cookies.get("id"), "cart");

                toast.success("Add to cart success fully");
            })
            .catch((err) => {
                console.log(err);
            });
    };
    const handleShowDetailProductSideBar = () => {
        setIsOpen(true);
        setType("detail");
        setDetailProduct(details);
    };

    const handleNavigateToDetailPage = () => {
        const path = `/product/${details?._id}`;
        navigate(path);
        console.log(details?._id);
    };

    return (
        <div
            className={isShowGrid ? "" : containerItem}
            style={{ cursor: "pointer" }}
            onClick={handleNavigateToDetailPage}
        >
            <div className={boxImage}>
                <img src={src} alt='src' />
                <img
                    src={prevSrc}
                    alt='prevSrc'
                    className={showImageWhenHover}
                />
                <div className={showFncWhenHover}>
                    <div className={boxIcon}>
                        <img src={suitIcon} alt='suitIcon' />
                    </div>
                    <div className={boxIcon}>
                        <img src={heartIcon} alt='heartIcon' />
                    </div>
                    <div className={boxIcon}>
                        <img src={reloadIcon} alt='reloadIcon' />
                    </div>
                    <div
                        className={boxIcon}
                        onClick={handleShowDetailProductSideBar}
                    >
                        <img src={eyeIcon} alt='eyeIcon' />
                    </div>
                </div>
            </div>
            <div className={content}>
                {!isHomePage && (
                    <>
                        <div className={boxSize}>
                            {details?.size.map((item) => {
                                return (
                                    <div
                                        className={cls(size, {
                                            [isActiveSize]:
                                                sizeChoose === item.name,
                                        })}
                                        key={item.name}
                                        onClick={() =>
                                            handleChooseSize(item.name)
                                        }
                                    >
                                        {item.name}
                                    </div>
                                );
                            })}
                        </div>
                        {sizeChoose && (
                            <div className={btnClear} onClick={handleClearSize}>
                                Clear
                            </div>
                        )}
                    </>
                )}

                <div className={detail}>
                    <div
                        className={cls(title, {
                            [textCenter]: !isHomePage && isShowGrid,
                        })}
                    >
                        {name}
                    </div>
                    <p
                        className={cls(des, {
                            [textCenter]: !isHomePage && isShowGrid,
                        })}
                    >
                        {price}
                    </p>
                </div>
                {!isHomePage && (
                    <MyButton
                        content={"ADD TO CART"}
                        className={btn}
                        onClick={() => handleAddToCart()}
                    />
                )}
            </div>
        </div>
    );
}

export default Productitem;
