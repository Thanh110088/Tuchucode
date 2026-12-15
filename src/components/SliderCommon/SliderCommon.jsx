import React from "react";
import SliderLib from "react-slick";
const Slider = SliderLib.default || SliderLib;
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { MdKeyboardArrowRight } from "react-icons/md";
import { MdKeyboardArrowLeft } from "react-icons/md";
import "./style.css";
function SliderCommon({ data }) {
    var settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        nextArrow: <MdKeyboardArrowRight />,
        prevArrow: <MdKeyboardArrowLeft />,
    };

    return (
        <Slider {...settings}>
            {data?.map((item, index) => {
                return (
                    <div key={index}>
                        <img src={item} alt={`Slide ${index}`} />
                    </div>
                );
            })}
        </Slider>
    );
}

export default SliderCommon;
