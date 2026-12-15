import React, { useContext, useState } from "react";
import style from "./styles.module.scss";
import { MdOutlineClose } from "react-icons/md";
import { deleteItem } from "@apis/cartService";
import { SideBarContext } from "@contexts/SideBar";
import LoadingTextCommon from "@components/LoadingTextCommon/LoadingTextCommon";
function ItemProduct({
    src,
    nameProduct,
    priceProduct,
    skuProduct,
    sizeProduct,
    quantityProduct,
    productId,
    userId,
}) {
    const [isDelete, setIsDelete] = useState(false);
    const { handleGetListProductCart } = useContext(SideBarContext);
    const {
        container,
        boxContent,
        title,
        price,
        size,
        boxClose,
        overlayLoading,
    } = style;
    const handleRemoveItem = () => {
        setIsDelete(true);
        deleteItem({ userId, productId })
            .then((res) => {
                setIsDelete(false);
                handleGetListProductCart(userId, "cart");
            })
            .catch((err) => {
                console.log(err);
                setIsDelete(false);
            });
    };
    return (
        <div className={container}>
            <div className={boxClose} onClick={handleRemoveItem}>
                <MdOutlineClose />
            </div>
            <img src={src} alt='img' />
            <div className={boxContent}>
                <div className={title}>{nameProduct}</div>
                <div className={size}>Size:{sizeProduct}</div>
                <div className={price}>
                    {quantityProduct}x${priceProduct}
                </div>
                <div className={price}>SKU:{skuProduct}</div>
            </div>
            {isDelete && (
                <div className={overlayLoading}>
                    <LoadingTextCommon />
                </div>
            )}
        </div>
    );
}

export default ItemProduct;
