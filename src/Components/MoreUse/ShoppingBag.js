import { Link } from "react-router-dom"
import { GiShoppingBag } from "react-icons/gi"
import {useState,useEffect} from 'react'
import { useSelector } from "react-redux"
import { ShoppingIcon } from "./More.style"
const ShoppingBag = () => {
    const quantity = useSelector(state => state.card.quantity);
    const [cardItems,setcardItems] = useState(0);
   useEffect(()=>{
    setcardItems(quantity);
   },[
    quantity
   ])
  return (
    <Link to='/card'>
        <ShoppingIcon cardItems={cardItems } className={!cardItems && 'empty' } >
            <GiShoppingBag />
        </ShoppingIcon>
    </Link>
  )
}

export default ShoppingBag