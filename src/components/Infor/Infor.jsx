import MainLayout from "@components/Layout/Layout";
import chatIcon from '@icons/svgs/chatIcon.svg'
import InforCard from "./InforCard/InforCard";
import { dataInfor } from "./constant";
import styles from './styles.module.scss'
function Infor() {
    const {container}=styles
    return ( <>
        <MainLayout>
            <div className={container}>
               {dataInfor.map((item)=>{
            return <InforCard key={item.content} content={item.content} src={item.src} description={item.description} />
           })}  
            </div>
           
        </MainLayout>

    </> );
}

export default Infor;