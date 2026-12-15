import React, { useContext } from "react";
import cls from "classnames";
import Cookies from "js-cookie";
import style from "../styles.module.scss";
import Productitem from "@components/ProductItem/ProductItem";
import { OurShopContext } from "@contexts/OurShopProvider";
import MainLayout from "@components/Layout/Layout";
import MyButton from "@components/Button/Button";
import LoadingTextCommon from "@components/LoadingTextCommon/LoadingTextCommon";

function ListProduct() {
    const { containterProduct, listProduct } = style;
    const {
        products,
        isLoading,
        isShowGrid,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useContext(OurShopContext);

    return (
        <>
            {isLoading ? (
                "LOADING..."
            ) : (
                <MainLayout>
                    <div
                        className={cls({
                            [containterProduct]: isShowGrid,
                            [listProduct]: !isShowGrid,
                        })}
                    >
                        {products.map((item) => {
                            return (
                                <Productitem
                                    key={item._id}
                                    src={item.images?.[0]}
                                    prevSrc={
                                        item.images?.[1] || item.images?.[0]
                                    }
                                    name={item.name}
                                    price={item.price}
                                    details={item}
                                    isHomePage={false}
                                    isShowGrid={isShowGrid}
                                />
                            );
                        })}
                    </div>
                    {hasNextPage && (
                        <div
                            style={{
                                width: "180px",
                                margin: "0 auto",
                            }}
                        >
                            <MyButton
                                content={
                                    isFetchingNextPage ? (
                                        <LoadingTextCommon />
                                    ) : (
                                        "LOAD MORE PRODUCT"
                                    )
                                }
                                onClick={() => fetchNextPage()}
                                disabled={isFetchingNextPage}
                            />
                        </div>
                    )}
                </MainLayout>
            )}
        </>
    );
}

export default ListProduct;
