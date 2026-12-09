import MainLayout from "../Layout/Layout";
import styles from './styles.module.scss';
function AdvandHeadling() {
    const {container,containerMiddleBox,title,des}=styles;
    return ( <MainLayout>
        <div className={container}>
            <div className={containerMiddleBox}>
                <p className={des}>don't miss super offers</p>
                <p className={title}>Our best products</p>
            </div>
           
        </div>
    </MainLayout> );
}

export default AdvandHeadling;