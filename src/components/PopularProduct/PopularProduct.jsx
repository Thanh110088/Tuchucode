import style from "./styles.module.scss";
import MainLayout from "../Layout/Layout";
import Productitem from "../ProductItem/ProductItem";

const PopularProduct = ({ data = [] }) => {
    const { container } = style;
    return (
        <MainLayout>
            <div className={container}>
                {data.map((item) => {
                    return (
                        <Productitem
                            key={item._id}
                            src={item.images?.[0]}
                            prevSrc={item.images?.[1] || item.images?.[0]}
                            name={item.name}
                            price={item.price}
                            details={item}
                        />
                    );
                })}
            </div>
        </MainLayout>
    );
};

export default PopularProduct;
