import CountDownBanner from "../CountDownBanner/CountDownBanner";
import MainLayout from "../Layout/Layout";
import Productitem from "../ProductItem/ProductItem";
import style from "./styles.module.scss";
function HeadlingListProduct({ data }) {
    const { container, containerItem, containerProduct } = style;
    return (
        <MainLayout>
            {/* <CountdownTimer targetDate={targetDate}/>        */}
            <div className={container}>
                <CountDownBanner />

                <div className={containerItem}>
                    <div className={containerProduct}>
                        {data.map((item) => {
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
                                    isHomePage={true}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}

export default HeadlingListProduct;
