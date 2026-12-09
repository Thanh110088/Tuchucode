import { useEffect, useState } from "react";
import AdvandHeadling from "../AdvanHeadling/AdvanHeadling";
import Banner from "../Banner/Banner";
import MyHeader from "../Header/Header";
import HeadlingListProduct from "../HeadlingListProducts/HeadlingListProduct";
import Infor from "../Infor/Infor";
import styles from "./styles.module.scss";
import { getProducts } from "@apis/productService";
import PopularProduct from "../PopularProduct/PopularProduct";
import SaleHomePage from "../SaleHomePage/SaleHomePage";
function HomePage() {
    const [listProduct, setListProduct] = useState([]);
    const { container } = styles;
    useEffect(() => {
        getProducts()
            .then((res) => {
                setListProduct(res?.contents || []);
            })
            .catch((err) => {
                console.error("Failed to fetch products:", err);
            });
    }, []);
    console.log(listProduct);

    return (
        <>
            <div className={container}>
                <MyHeader />
                <Banner />
                <Infor />
                <AdvandHeadling />
                <HeadlingListProduct data={listProduct.slice(0, 2)} />
                <PopularProduct data={listProduct.slice(2, 10)} />
                <SaleHomePage />
                <div style={{ height: "100px" }}></div>
            </div>
        </>
    );
}

export default HomePage;
