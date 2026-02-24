import {CardItemContainer,ItemImg,ItemText,ItemOption} from './Card.style'
import {useState} from 'react'
import {MdDeleteOutline} from 'react-icons/md'
import {  useDispatch } from 'react-redux'
import {increamentProduct,decreamentProduct,deleteFromCard}  from '../Redux/cardSlice'


const CardItem = ({data}) => {
    const [counter,setCounter] = useState(1);
    const {name,image,price,id} = data;

    const dispatch = useDispatch();
   
    const increaseCounter =()=> {
        setCounter(counter + 1);
        dispatch(increamentProduct(data));
    }
    const decreamentCounter =()=> {
        if(counter > 1) {
            setCounter(counter - 1);
            dispatch(decreamentProduct(data));
        }
      
    }

  
   
  return (

    <CardItemContainer>
        <ItemImg>
            <img  src={image} alt={name} />
        </ItemImg>
        <ItemText>
           
            <h3>{name} </h3>
            <h4>{price}</h4>
            <div>
                <span onClick={()=>decreamentCounter()}>-</span>
                <span> {counter} </span>
                <span onClick={()=>increaseCounter()}>+</span>
            </div>
        </ItemText>
        <ItemOption>
           <span onClick={()=>dispatch(deleteFromCard(id))}>
                <MdDeleteOutline />
            </span>
        </ItemOption>
    </CardItemContainer>
  )
}

export default CardItem