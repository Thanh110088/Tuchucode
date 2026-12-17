import React from "react";
import SliderLib from "react-slick";
const Slider = SliderLib.default || SliderLib;
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdKeyboardArrowLeft } from "react-icons/md";
import "./style.css";
import Productitem from "@components/ProductItem/ProductItem";

function SliderCommon({ data, isProductItem = false, slideShow = 1 }) {
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: slideShow,
        slidesToScroll: 1,
        nextArrow: <MdKeyboardArrowRight />,
        prevArrow: <MdKeyboardArrowLeft />,
    };

    return (
        <Slider {...settings}>
            {data?.map((item, index) => {
                return (
                    <>
                        {isProductItem ? (
                            <Productitem
                                src={item.images?.[0]}
                                prevSrc={item.images?.[1] || item.images?.[0]}
                                name={item.name}
                                price={item.price}
                                details={item}
                                isHomePage={false}
                            />
                        ) : (
                            <div key={index}>
                                <img src={item} alt={`Slide ${index}`} />
                            </div>
                        )}
                    </>
                );
            })}
        </Slider>
    );
}

export default SliderCommon;
