import React, { useContext } from "react";
import { CiCircleList } from "react-icons/ci";
import { TfiLayoutGrid4 } from "react-icons/tfi";
import style from "../styles.module.scss";
import cls from "classnames";
import { OurShopContext } from "@contexts/OurShopProvider";
import SelectBox from "./SelectBox";
function Filter() {
    const {
        containerFilter,
        boxIcon,
        boxLeft,
        boxRight,
        selectBox,
        show,
        sort,
    } = style;
    const {
        showOptions,
        sortOptions,
        showId,
        sortId,
        setIsShowGrid,
        handleFilterChange,
    } = useContext(OurShopContext);

    return (
        <div className={containerFilter}>
            <div className={boxLeft}>
                <SelectBox
                    options={sortOptions}
                    getValue={(val) => handleFilterChange("sortType", val)}
                    className={cls(selectBox, sort)}
                    defaultValue={sortId}
                />

                <div className={boxIcon}>
                    <TfiLayoutGrid4
                        style={{ fontSize: "24px", cursor: "pointer" }}
                        onClick={() => setIsShowGrid(true)}
                    />
                    <div
                        style={{
                            width: "1px",
                            height: "20px",
                            backgroundColor: "#e1e1e1",
                        }}
                    />
                    <CiCircleList
                        style={{ fontSize: "27px", cursor: "pointer" }}
                        onClick={() => setIsShowGrid(false)}
                    />
                </div>
            </div>
            <div className={boxRight}>
                <div
                    style={{
                        fontSize: "14px",
                        color: "#555",
                    }}
                >
                    Show
                </div>
                <SelectBox
                    defaultValue={showId}
                    className={cls(selectBox, show)}
                    options={showOptions}
                    getValue={(val) => handleFilterChange("limit", val)}
                />
            </div>
        </div>
    );
}

export default Filter;
