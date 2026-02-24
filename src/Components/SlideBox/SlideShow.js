import {Bollets,Bollet,SlidersBox,FirstCol,Sliders,SlidersBtn} from './Slide.style'
import {SlideData,SlideNew} from '../../data'
import SlideItem from './SlideItem'
import { Link } from 'react-router-dom'
import {useState} from 'react'
import {FaAngleLeft,FaAngleRight} from 'react-icons/fa'
import { useSelector } from 'react-redux'

const SlideShow = () => {
  const [data,setData]= useState(SlideData);
  const [pos,setPos]= useState(0);
  const [active,setActive]= useState(false);
  const {quantity} = useSelector(state =>state.love)
  const setNewData = ()=> {
    if(!active){
      setData(SlideNew);
      setActive(true);
    }
  
  }
  const setSlideData = ()=> {
    if(active){
      setData(SlideData);
      setActive(false)
    }
  }
 
  const nextSlide = ()=>{
    pos < data.length - 1 ? setPos(pos + 1): setPos(0);
  }
  const prevSlide = ()=>{
    pos > 0 ? setPos(pos - 1): setPos(data.length - 1);
  }
 
  return (
    <SlidersBox>
            <FirstCol>
              <div>
                <li className={ quantity > 0 ? 'loved':''} >
                  <Link to='/products/love'>
                   loved
                  </Link>
                </li>
                  <li onClick={()=> setNewData()} className={active ? 'active':'' } >
                    new
                  </li>  
                <li onClick={()=>setSlideData()} className={!active ? 'active':''} >
                   favo
                </li>
              </div>
            </FirstCol>
            <Sliders>
              <SlidersBtn>
                <FaAngleLeft onClick={prevSlide} className='left'/>
                <FaAngleRight onClick={nextSlide} className='right' />
              </SlidersBtn>
              <SlideItem data={data[pos]} />
             
              
              <Bollets>
               {data.map((e,i)=>(
                 <Bollet order={pos === i ? 5:i+ 1} img={e.image} key={i} className={pos === i  ?"active":''}
                      onClick={()=>setPos(i)}
                 >

                 </Bollet>
               ))}
              </Bollets>
            </Sliders>
          </SlidersBox> 
  )
}

export default SlideShow
