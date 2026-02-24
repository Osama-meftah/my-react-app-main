import  {HeaderContent,Logo,ShopAndApp,App,SideBar} from './Header.style'
import Img from '../../assets/images/about.jpg'
import {MdAdd} from 'react-icons/md'
import {GoHome} from 'react-icons/go'
import {GiSettingsKnobs} from 'react-icons/gi'
import {AiOutlineCreditCard} from 'react-icons/ai'
import {MdElectricCar,MdLogin,MdLogout} from 'react-icons/md'
import {IoMdClose} from 'react-icons/io'
import {FaFirefox,FaSun} from 'react-icons/fa'
import {CgMenuRight} from 'react-icons/cg'
import {BiMoon} from 'react-icons/bi'
import { NavLink } from 'react-router-dom'
import ShoppingBag from '../MoreUse/ShoppingBag'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { addToCard } from '../../Redux/cardSlice'
import {deleteAllLove} from '../../Redux/loveSlice'
const Header = ({taggleTheme,setTaggleTheme,isClose,setIsClose}) => {
    const {loveProducts}  = useSelector(state => state.love);
    const [data,setData]= useState(loveProducts);
    const dispatch = useDispatch();
    localStorage.setItem('theme',JSON.stringify(taggleTheme))
    const setTheme = ()=> {
        taggleTheme ? setTaggleTheme(false):setTaggleTheme(true);
        localStorage.setItem('theme',JSON.stringify(taggleTheme))
    }
    useEffect(()=>{
        setData(loveProducts)
    },[data,loveProducts])

    const addLoveTocard = ()=> {
        if(data.length > 1){
            data.map(e => (
                dispatch(addToCard(e))
            ))
                dispatch(deleteAllLove())
            
        }
    }
  return (
    <HeaderContent>
        <Logo>
            <FaFirefox />
        </Logo>
        <ShopAndApp>
            <ShoppingBag />
            <App>
            
                <CgMenuRight className={ isClose && 'open'} onClick={()=> setIsClose(true) } />
                <IoMdClose className={ !isClose && 'open'}  onClick={()=> setIsClose(false)} />
            </App>
        </ShopAndApp>
       
        <SideBar className={ isClose ?'active':''} >
            <ul>
                
                <div className='user'>
                    <img src={Img} alt="car"/>
                    <div>
                        <h4>User Name</h4>
                        <p>osamameftah900@gmail.com</p>
                    </div>
                </div>
                <li>
                    <NavLink className={({isActive})=> isActive ? "link active" : 'link'}  to='/'>
                    <GoHome className='dIcon' />
                    <span>Home</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink className={({isActive})=> isActive ? "link active" : 'link'}   to='/card'>
                    <AiOutlineCreditCard className='dIcon' />
                    <span>cart</span>
                    </NavLink>
                </li>
                <li>
                    <MdElectricCar  className='dIcon'/>
                    <span>new</span>
                </li>
                <li>
                    <NavLink className={({isActive})=> isActive ? "link active" : 'link'}   to='/login'>
                        <MdLogin  className='dIcon' />
                        <span>log in</span>
                    </NavLink>
                </li>
                <li>
                    <GiSettingsKnobs  className='dIcon' />
                    <span>settings</span>
                </li>
                { data.length !== 0  &&
                <div className='fav'>
               
                       { data.map((e) =>(
                            <div key= { e.id}>
                                <img src={e.image} alt = {e.name} />
                                <h5>{e.name}</h5>
                            </div>
                        ))
                       }

                    <button onClick={()=>addLoveTocard()}>
                        <MdAdd className='icon' />
                        <span>add loved to card</span>
                    </button>
                </div>
                }
               
                <li className='logOutTheme'>
                    
                    <NavLink className='logOut' to='/login'>
                        <MdLogout />
                        <span>log out</span>
                    </NavLink>
                    <div className='theme'>
                        {taggleTheme 
                            ? <p onClick={()=>setTheme()} >
                                <FaSun  /><span>light</span>
                            </p>
                            : <p onClick={()=>setTheme()}>
                                <BiMoon />
                                <span>dark</span>
                            </p>
                        }
                        
                    </div>
                </li>

            </ul>
        </SideBar>
        
    </HeaderContent>
  )
}

export default Header