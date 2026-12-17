import { addProductToCart } from "../apis/cartService";

export const handleAddProductToCart = (
    userId,
    setIsOpen,
    setType,
    handleGetListProductCart,
    toast,
    sizeChoose,
    productId,
    quantity,
    setIsLoading
) => {
    if (!userId) {
        setIsOpen(true);
        setType("login");
        toast.warning("vui long dang nhap de them san pham");
        return;
    }
    if (!sizeChoose) {
        toast.warning("vui long chon size de them san pham");
        setIsLoading(false);
        return;
    }

    const data = {
        userId,
        productId,
        quantity,
        size: sizeChoose,
    };
    setIsLoading(true);
    addProductToCart(data)
        .then(() => {
            setIsOpen(true);
            setType("cart");
            handleGetListProductCart(userId, "cart");
            toast.success("Add to cart success fully");
        })
        .catch((err) => {
            console.log(err);
            setIsLoading(false);
            toast.error("Add to cart failed");
        });
};
