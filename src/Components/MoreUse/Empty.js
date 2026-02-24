import styled from "styled-components"
import { Link } from "react-router-dom"
import { FaAngleRight } from "react-icons/fa"
import { DefaultP,DefaultBtn,Flex,DefaultSupTitle } from "../../styles/Theme"
export const EmptyData = styled.div`
    display:flex;
    justify-content:center;
    align-items:center;
    color:black;
    padding:1rem;
    margin:1rem 0;
    flex-direction:column;
    h4 {
        ${DefaultSupTitle}

    }
    p {
        margin-top:1rem;
        ${DefaultP}
    }
    button {
        ${DefaultBtn}
        ${Flex}
        padding:.5rem;
        margin-top:1rem;
        border-radius:.5rem;
    }

`

const Empty = () => {
  return (
    <EmptyData className='empty'>
    <h4>there is no products to show</h4>
    <p>add some products </p>
    <Link to='/products/new'>
       <button>
          <span>from here</span>
          <FaAngleRight />
       </button>
    </Link>
 
    </EmptyData>
  )
}

export default Empty