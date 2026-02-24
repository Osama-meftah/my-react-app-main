import  { useState,useEffect } from 'react'
import { CardContainer,CardSummary } from './Card.style'
import {Container} from '../Components/MoreUse/More.style.js'
import {Title,Icons} from '../Products/Products.style'
import {FaAngleLeft} from 'react-icons/fa'
import { GoSignIn } from 'react-icons/go'
import CardItem from './CardItem'
import Footer from '../Components/Footer/Footer'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Empty from '../Components/MoreUse/Empty'
import {AiOutlineFacebook,AiOutlineInstagram,AiOutlineWhatsApp,AiOutlineTwitter,AiOutlineCopyright} from 'react-icons/ai'
const Card = () => {
  const {products,totalPrice,quantity} = useSelector(state => state.card)
  const [data,setData] = useState([])
  useEffect(()=>{
    setData(products)
  },[data,products])
 


      

  return (
    
    <Container>
    <Title>
      <Icons>
          <Link to='/'>
              <span>
                  <FaAngleLeft />
              </span>
          </Link>
            
          <h4>Cart</h4>
          <Link to='/login'>
              <span>
                <GoSignIn />
              </span>
          </Link>
        
          </Icons>
      </Title>
      <CardContainer >
          {
               products.length !== 0 ? data.map(e=> (<CardItem key={e.id} data={e} />)) : 
                <Empty />
          }
      </CardContainer>
      <CardSummary>
        <div>
          <h5>total quantity:</h5>
          <h5>{quantity}</h5>
        </div>
        <div>
          <h5>discount:</h5>
          <h5>30%</h5>
        </div>
        <div className='total'>
          <h5>total:</h5>
          <h5>${totalPrice }</h5>
        </div>
        <p>
          <button>check now</button>
          <div className="social">
                    <AiOutlineWhatsApp />
                    <AiOutlineFacebook />
                    <AiOutlineInstagram />
                    <AiOutlineTwitter />

          </div>
        </p>
      </CardSummary>
      <Footer />
    </Container>
  )
}

export default Card