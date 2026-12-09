import MyButton from "../Button/Button";
import CountdownTimer from "../CountDownTimer/CountDownTimer";
import style from "./styles.module.scss";
function CountDownBanner() {
    const targetDate = "2027-12-23T00:00:00";

    const { container } = style;
    return (
        <div className={container}>
            <div>
                <CountdownTimer targetDate={targetDate} />
            </div>
            <p>The classics make a comeback</p>
            <div>
                <MyButton content={"Buy Now"} />
            </div>
        </div>
    );
}

export default CountDownBanner;
