import style from "./styles.module.scss";
import eyeIcon from "@icons/svgs/eyeIcon.svg";
import suitIcon from "@icons/svgs/suitIcon.svg";
import heartIcon from "@icons/svgs/heartIcon.svg";
import reloadIcon from "@icons/svgs/reloadIcon.svg";
function Productitem({ src, prevSrc, name, price }) {
    const {
        boxImage,
        showImageWhenHover,
        showFncWhenHover,
        boxIcon,
        title,
        des,
        detail,
    } = style;
    return (
        <div>
            <div className={boxImage}>
                <img src={src} alt='src' />
                <img
                    src={prevSrc}
                    alt='prevSrc'
                    className={showImageWhenHover}
                />
                <div className={showFncWhenHover}>
                    <div className={boxIcon}>
                        <img src={suitIcon} alt='suitIcon' />
                    </div>
                    <div className={boxIcon}>
                        <img src={heartIcon} alt='heartIcon' />
                    </div>
                    <div className={boxIcon}>
                        <img src={reloadIcon} alt='reloadIcon' />
                    </div>
                    <div className={boxIcon}>
                        <img src={eyeIcon} alt='eyeIcon' />
                    </div>
                </div>
            </div>
            <div className={detail}>
                <div className={title}> {name}</div>
                <p className={des}>{price}</p>
            </div>
        </div>
    );
}

export default Productitem;
