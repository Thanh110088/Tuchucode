import styles from '../styles.module.scss'
import { dataInfor } from '../constant';
function InforCard({content,description,src}) {
    const {containerCard,containerContent}=styles;
    return ( 
    <div className={containerCard}>
        <div>
            <img src={src} alt=""  width={40} height={40}/>
        </div>
        <div className={containerContent}>
            <p>{content}</p>
            <p>{description}</p>
        </div>
        
    </div> );
}

export default InforCard;