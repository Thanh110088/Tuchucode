import { useContext, useState } from "react";
import styles from "../styles.module.scss";
import { SideBarContext, SideBarProvider } from "../../../contexts/SideBar";
import { StoreContext } from "@contexts/StoreProvider";
import { useNavigate } from "react-router-dom";

function Menu({ content, ref }) {
    const { menu, subMenu } = styles;
    const navigate = useNavigate();
    const [isShowSubMenu, setIsShowSubMenu] = useState(false);
    const { userInfo, handleLogout } = useContext(StoreContext);
    const { setType, setIsOpen } = useContext(SideBarContext);
    const handleClickShowLogin = () => {
        if (content === "Sign in" && !userInfo) {
            setIsOpen(true);
            setType("login");
        }
        if (content === "Our Shop") {
            navigate("/shop");
        }
    };
    const handleRenderContext = (content) => {
        if (content == "Sign in" && userInfo) {
            return `Helo:${userInfo?.username}`;
        } else {
            return content;
        }
    };
    const handleHover = () => {
        if (content === "Sign in" && userInfo) {
            setIsShowSubMenu(true);
        }
    };

    return (
        <>
            <div
                className={menu}
                onClick={handleClickShowLogin}
                onMouseEnter={handleHover}
            >
                {handleRenderContext(content)}{" "}
                {isShowSubMenu && (
                    <div
                        className={subMenu}
                        onClick={handleLogout}
                        onMouseLeave={() => setIsShowSubMenu(false)}
                    >
                        Login
                    </div>
                )}
            </div>
        </>
    );
}

export default Menu;
