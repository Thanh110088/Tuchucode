import MyHeader from "@components/Header/Header";
import Contents from "./components/contents/Contents";
import Steps from "./components/steps/Steps";
import style from "./styles.module.scss";
import { SideBarContext } from "@contexts/SideBar";

import MainLayout from "@components/Layout/Layout";
function Cart() {
    const { container } = style;
    return (
        <>
            <MyHeader />
            <div className={container}>
                <Steps />
                <MainLayout>
                    <Contents />
                </MainLayout>
            </div>
        </>
    );
}

export default Cart;
