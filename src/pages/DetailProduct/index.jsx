import { useContext, useEffect, useState } from "react";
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
import LoadingTextCommon from "@components/LoadingTextCommon/LoadingTextCommon";
import Cookies from "js-cookie";
import SliderCommon from "../../components/SliderCommon/SliderCommon";
import { SideBarContext } from "@contexts/SideBar";
import cls from "classnames";
import {
    getDetailProducts,
    getRealtedProducts,
} from "../../apis/productService";
import { useNavigate, useParams } from "react-router-dom";
import { ToastContext } from "../../contexts/ToastProvider";
import { handleAddProductToCart } from "../../ultis/helper";
function DetailProduct() {
    const {
        container,
        navigateSection,
        contentSection,
        imageBox,
        inforBox,
        title,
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
        clear,
        activeDisabled,
        loading,
        error,
    } = style;
    const [quantity, setQuantity] = useState(1);
    const [siseChoose, setSizeChoose] = useState("");
    const [data, setData] = useState();
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [isLoadingDetail, setIsLoadingDetail] = useState(false);
    const {
        setIsOpen,
        setType,
        handleGetListProductCart,
        setDetailProduct,
        setIsLoading,
        listProduct,
    } = useContext(SideBarContext);
    const { toast } = useContext(ToastContext);
    const navigate = useNavigate();
    const param = useParams();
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
    const handleNavigateBack = () => {
        navigate(-1); // Navigate back to the previous page
    };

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
    const fetchDataDetail = async (id) => {
        setIsLoadingDetail(true);
        try {
            const response = await getDetailProducts(id);
            setData(response);
            setIsLoadingDetail(false);
        } catch (error) {
            setIsLoadingDetail(false);
            setData(null);
            toast.error("Product not found. Please try again later.");
            console.error("Error fetching detail product:", error);
        }
    };
    const fetchDataRelatedProducts = async (id) => {
        try {
            const response = await getRealtedProducts(id);
            setRelatedProducts(response?.relatedProducts);
        } catch (error) {
            setRelatedProducts([]);
            console.error("Error fetching related products:", error);
        }
    };

    const handleAddToCart = () => {
        const userId = Cookies.get("id");
        handleAddProductToCart(
            userId,
            setIsOpen,
            setType,
            handleGetListProductCart,
            toast,
            siseChoose,
            data?._id,
            quantity,
            setIsLoading
        );
    };

    useEffect(() => {
        // Fetch product details from API and set the data state
        if (param.id) {
            fetchDataDetail(param.id);
            fetchDataRelatedProducts(param.id);
        }
    }, [param]);
    console.log(data);
    console.log(relatedProducts);

    return (
        <div>
            <MyHeader title='Detail Product' />
            <MainLayout>
                <div className={container}>
                    <div className={navigateSection}>
                        <div>Home {">"}</div>
                        <div>{"<"} Return to previous page </div>
                    </div>
                    {isLoadingDetail ? (
                        <div className={loading}>
                            <LoadingTextCommon />
                        </div>
                    ) : (
                        <>
                            {!data ? (
                                <div className={error}>
                                    <p>Product not found.</p>
                                    <MyButton
                                        content={"Go Back"}
                                        onClick={handleNavigateBack}
                                    />
                                </div>
                            ) : (
                                <div className={contentSection}>
                                    <div className={imageBox}>
                                        {data?.images.map((item, index) => {
                                            return (
                                                <div key={index}>
                                                    {renderImage(item)}
                                                </div>
                                            );
                                        })}
                                    </div>
                                    <div className={inforBox}>
                                        <h1 className={title}>{data?.name}</h1>
                                        <p className={price}>{data?.price}</p>
                                        <p className={description}>
                                            {data?.description}
                                        </p>
                                        <div className={titleSize}>
                                            <p>Size: {siseChoose}</p>
                                        </div>

                                        <div className={boxSize}>
                                            {data?.size.map((item, index) => (
                                                <div
                                                    key={index}
                                                    className={cls(size, {
                                                        [active]:
                                                            siseChoose ===
                                                            item.name,
                                                    })}
                                                    onClick={() =>
                                                        handleSideChoose(
                                                            item.name
                                                        )
                                                    }
                                                >
                                                    {item.name}
                                                </div>
                                            ))}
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
                                                <div onClick={handleDecrement}>
                                                    -
                                                </div>
                                                <div>{quantity}</div>
                                                <div onClick={handleIncrement}>
                                                    +
                                                </div>
                                            </div>
                                            <div className={btn}>
                                                <MyButton
                                                    content={"ADD TO CART"}
                                                    customClassName={
                                                        !siseChoose &&
                                                        activeDisabled
                                                    }
                                                    onClick={handleAddToCart}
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
                                                    !siseChoose &&
                                                    activeDisabled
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
                                        {dataAccordionMenu.map(
                                            (item, index) => {
                                                return (
                                                    <AccordionMenu
                                                        key={index}
                                                        titleMenu={
                                                            item.titleMenu
                                                        }
                                                        contentJsx={
                                                            item.contentJsx
                                                        }
                                                        onClick={() =>
                                                            handleSetMenuSelected(
                                                                item.id
                                                            )
                                                        }
                                                        isSelected={
                                                            menuSelected ===
                                                            item.id
                                                        }
                                                    />
                                                );
                                            }
                                        )}
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    <div>
                        {relatedProducts.length ? (
                            <>
                                <h2>Related product</h2>
                                <SliderCommon
                                    data={relatedProducts}
                                    isProductItem={true}
                                    slideShow={4}
                                />
                            </>
                        ) : (
                            <></>
                        )}
                    </div>
                </div>
            </MainLayout>
        </div>
    );
}

export default DetailProduct;
