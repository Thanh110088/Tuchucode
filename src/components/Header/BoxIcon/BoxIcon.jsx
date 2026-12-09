import styles from "../styles.module.scss";
import fbIcon from '@icons/svgs/fbIcon.svg'
import insIcon from '@icons/svgs/insIcon.svg'
import ytbIcon from '@icons/svgs/ytbIcon.svg'
import reloadIcon from '@icons/svgs/reloadIcon.svg'
import heartIcon from '@icons/svgs/heartIcon.svg'
import cartIcon from '@icons/svgs/cartIcon.svg'

function BoxIcon({type,ref}) {
    const{boxIcon}=styles;
    const handleRenderIcon=(type)=>{
        switch(type){
            case 'fb':
                return fbIcon;
            case "ins":
                return insIcon;
            case "ytb":
                return ytbIcon;
        }
    };
    return (
        <div className={boxIcon}>
            <img src={handleRenderIcon(type)} alt={type} />
        </div>
    );
}

export default BoxIcon;