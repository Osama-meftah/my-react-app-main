import { ItemBox,ItemImage,ItemText,Love,AddIcon } from "./NewItems.style"
import {MdAdd,MdOutlineBookmarkAdded} from 'react-icons/md'
import {AiOutlineLike,AiOutlineStar} from 'react-icons/ai'
import {RiHeartFill} from 'react-icons/ri'
import { IoHeartDislikeSharp } from "react-icons/io5"
import { Link } from "react-router-dom"
import {AiOutlineWhatsApp} from 'react-icons/ai'
import { addToCard, deleteFromCard } from "../../Redux/cardSlice"
import { useDispatch, useSelector } from "react-redux"
import { addToLove,deleteLove } from "../../Redux/loveSlice"
import { useEffect, useState } from "react"
const NewItem = ({item}) => {
  

  const dispatch = useDispatch();
  const [add,setAdd] = useState(false)
  const [love,setLove] = useState(false)
  const {id,name,image,price ,description,rate,like} = item;
  const [addItem,setAddItem]= useState({})
  const {loveProducts} = useSelector(state =>state.love)
  const {products} = useSelector(state =>state.card)
 
  
  const addItemToLove = ()=> {
    dispatch(addToLove(item))
    setLove(true);

  
  }
  const deleteItemFromLove = ()=> {
    dispatch(deleteLove(id))
    setLove(false);

  }
  const addItemToCard=()=>{
    setAdd(true)
    dispatch(addToCard(addItem))
  }
  const deleteItemFromCard =()=>{
    dispatch(deleteFromCard(id))
    setAdd(false);
  }
 

  useEffect(()=>{
    setAddItem(item)
    if(products.length > 0){
        products.map((e)=>{
          if(e.id === id){
            setAdd(true)
          }
        })
    }
    if(loveProducts.length > 0){
      products.map((e)=>{
        if(e.id === id){
          setLove(true)
        }
      })
  }
   
  },[item,loveProducts.length,products])


  return (
    <ItemBox id ={id}>
        <Love>
          {love ? <IoHeartDislikeSharp onClick={()=>deleteItemFromLove()} /> :<RiHeartFill  onClick={()=>addItemToLove()} />}
        </Love>
        <ItemImage>
            <Link to={`/product/${id}`}>
              <img src={image} alt={name} />
            </Link>  
        </ItemImage>
        <ItemText>
          <div className='titleAndIcon'>
            <div className="title">
                  <h2>{name}</h2>
                  <h3>${price}</h3>
                
            </div>
           
            <div className="icons">
               
                <div className='star'>
                  <AiOutlineStar className="icon " />
                  <span>{rate}</span>
                </div>
                <div className="like">
                  <AiOutlineLike  className="icon "/>
                  <span>{like}</span>
                </div>
                <div className="what">
                  <AiOutlineWhatsApp  />
                </div>
            </div>
          </div> 
            
           
           <AddIcon>
           <div>
                < br />
                <p>{description}</p>
                
            </div>
            <div  className='addIcon'>
                { add ? <>
                  <MdOutlineBookmarkAdded className='added' onClick={()=>{
                  deleteItemFromCard()
                }} />
                </> : <MdAdd className='add' onClick={()=>{
                  addItemToCard()
                }}/>}
             </div>
           </AddIcon>
         
           
        </ItemText>
    </ItemBox>
  )
}

export default NewItem