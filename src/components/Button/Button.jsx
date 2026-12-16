import styles from "./styles.module.scss";
import classNames from "classnames";
function MyButton({
    content,
    className,
    isPrimary = true,
    customClassName = false,
    ...props
}) {
    const { btn, primaryBtn, secondaryBtn } = styles;
    return (
        <button
            {...props}
            className={classNames(btn, className, {
                [primaryBtn]: isPrimary,
                [secondaryBtn]: !isPrimary,
                [customClassName]: customClassName,
            })}
        >
            {content}
        </button>
    );
}

export default MyButton;
