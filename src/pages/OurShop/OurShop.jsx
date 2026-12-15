import { useNavigate } from "react-router-dom";
import MyHeader from "@components/Header/Header";
import MainLayout from "@components/Layout/Layout";
import style from "./styles.module.scss";
import Banner from "./components/Banner";
import OurShopProvider from "@contexts/OurShopProvider";
import Filter from "./components/Filter";
import ListProduct from "./components/ListProduct";
function OurShop() {
    const navigate = useNavigate();

    const { container, functionBox, specialText, btnBack } = style;
    const handleBackPreviousPage = () => {
        navigate(-1);
    };
    return (
        <>
            <OurShopProvider>
                <MyHeader />
                <MainLayout>
                    <div className={container}>
                        <div className={functionBox}>
                            <div>
                                Home &gt;{" "}
                                <span className={specialText}>Shop</span>
                            </div>
                            <div
                                onClick={handleBackPreviousPage}
                                className={btnBack}
                            >
                                &lt; Return to previous page
                            </div>
                        </div>
                    </div>
                    <Banner />
                    <Filter />
                    <ListProduct />
                </MainLayout>
            </OurShopProvider>
        </>
    );
}

export default OurShop;
