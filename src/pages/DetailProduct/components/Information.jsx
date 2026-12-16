import React from "react";
import style from "../styles.module.scss";
function Information() {
    const { containerInfor, itemInfor, title, des } = style;
    const dataInfo = [
        { id: 1, title: "Size", content: "S,M,L,XL" },
        { id: 2, title: "Materials", content: "Cotton" },
        { id: 3, title: "Color", content: "Black,Blue" },
    ];
    return (
        <div className={containerInfor}>
            {dataInfo.map((item) => (
                <div key={item.id} className={itemInfor}>
                    <div className={title}>{item.title}</div>
                    <div className={des}>{item.content}</div>
                </div>
            ))}
        </div>
    );
}

export default Information;
