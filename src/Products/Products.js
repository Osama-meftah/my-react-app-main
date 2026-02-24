import {Container} from '../Components/MoreUse/More.style.js'
import {Title,Icons} from './Products.style'
import {FaAngleLeft} from 'react-icons/fa'
import Footer from '../Components/Footer/Footer'
import NewItems from '../Components/NewItems/NewItems'
import {cars} from '../data'
import {Link, useParams} from 'react-router-dom'
import ShoppingBag from "../Components/MoreUse/ShoppingBag"
import { useEffect ,useState} from 'react'
import Empty from '../Components/MoreUse/Empty.js'
import { useSelector } from 'react-redux'


const Products = () => {
  const [data,setData] = useState([])
  const [empty,setEmpty] = useState(true)
  const {content} = useParams();
  const {loveProducts} = useSelector(state => state.love);
  console.log(loveProducts)
  useEffect(()=>{
    if(content === 'love'){
      setData(loveProducts);
      data.length !== 0 ? setEmpty(false):setEmpty(true)
    }else {
  
      setData(cars)
      setEmpty(false)
    }
  },[content,loveProducts,data])
  return (
    <Container>
        <Title>
            <Icons>
                   <Link to='/'>
                    <span>
                        <FaAngleLeft />
                    </span>
                    </Link>
                    <h4>{content}</h4>
                    
                    <ShoppingBag />
                   
                   
                </Icons>
        </Title>
        { empty ? <Empty />:
            <NewItems love= {content === 'love' ? true : false} data={data}/>
        }
           
        <Footer />
    </Container>
  )
}

export default Products