import { NewData } from "../Home/Home.styles"
import {Container} from '../Components/MoreUse/More.style.js'
import {Image,ProductBox,ImageBox,Icons,Details,NameLove,Properaties,Related,Description,AddToCard} from './Product.style'
import {MdAdd} from 'react-icons/md'
import {FaAngleLeft} from 'react-icons/fa'
import {GiShoppingBag} from 'react-icons/gi'
import {AiOutlineLike,AiOutlineStar} from 'react-icons/ai'
import {RiHeartFill} from 'react-icons/ri'
import { cars } from "../data"
import {Link} from 'react-router-dom'
import { useParams } from "react-router-dom"
import { useState,useEffect } from "react"
import { IoHeartDislikeSharp } from "react-icons/io5"
import NewItems from "../Components/NewItems/NewItems"
import Footer from '../Components/Footer/Footer'
import ShoppingBag from "../Components/MoreUse/ShoppingBag"
const Product = () => {
    const {id} = useParams()
    const {name,description,image,price,rate,like} = cars[id-1];
    
    const [love,setLove] = useState(false)
    const [imageSrc,setImageSrc] = useState('');
    useEffect(()=>{
        window.scrollTo(0,0);
        setImageSrc(image);
    },[id])
   
  return (
    <Container>
         <Icons>
                <Link to='/'>
                    <span>
                        <FaAngleLeft />
                    </span>
                </Link>
                <ShoppingBag />
        </Icons>
        <ProductBox>
            <ImageBox>         
                <img src={imageSrc} alt={name} />
                <AddToCard>
                    <h4>$ {price}</h4>
                    <button>
                        <MdAdd />
                        <span>boy it</span>
                    </button>
                </AddToCard>
            </ImageBox>
           
            <Details>
                <NameLove>
                    <h4>{name}</h4>
                    <p> {love ? <IoHeartDislikeSharp onClick={()=>setLove(false)} /> :<RiHeartFill  onClick={()=>setLove(true)} />}</p>
                </NameLove>
                <Properaties>
                    <p className='star'>
                        <AiOutlineStar />
                        <span>{rate}</span>
                    </p>
                    <p  className='like'>
                        <AiOutlineLike />
                        <span>{like}</span> 
                    </p>
                </Properaties>
                <Related>
                    {
                        cars.map((car)=>(
                            <Image onClick={()=>setImageSrc(car.image)} id={car.id} key={car.id}>
                                <img  src={car.image} alt ={car.name} />
                            </Image>
                            
                        ))
                    }
                </Related>
                <Description>
                    {description}
                </Description>
               
            </Details>
        </ProductBox>
        <br />
        <NewData>
            <h3>the related products</h3>
        </NewData>
        <NewItems data={cars} />
        <Footer />
    </Container>
  )
}

export default Product
