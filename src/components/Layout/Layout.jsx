import styles from "./styles.module.scss";
const { wrapLayout, container } = styles;
function MainLayout({ children }) {
    return (
        <main className={wrapLayout}>
            <div className={container}>{children}</div>
        </main>
    );
}

export default MainLayout;
