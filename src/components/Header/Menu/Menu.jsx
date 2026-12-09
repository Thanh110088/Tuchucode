import { useContext } from "react";
import styles from "../styles.module.scss";
import { SideBarContext, SideBarProvider } from "../../../contexts/SideBar";

function Menu({ content, ref }) {
    const { menu } = styles;
    const { setType, setIsOpen } = useContext(SideBarContext);
    const handleClickShowLogin = () => {
        if (content === "Sign in") {
            setIsOpen(true);
            setType("login");
        }
    };
    return (
        <>
            <div className={menu} onClick={handleClickShowLogin}>
                {content}
            </div>
        </>
    );
}

export default Menu;
