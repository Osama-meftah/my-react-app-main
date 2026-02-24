import React, { useEffect ,useState} from 'react'
import styled from 'styled-components'

export const Note = styled.div`
width: 90vw;
height: 40px;
background: #ffffff;
text-align: center;
position: fixed;
left: 50%;
top: 10px;
-webkit-transform: translateX(-50%);
-ms-transform: translateX(-50%);
transform: translateX(-50%);
border-radius: 0.5rem;
transition:all .3s;
font-size: 1rem;
font-family: 'g';
padding: 0.5rem;
z-index: 100;
color:${(prop)=>prop.error ? 'red':'green'};
opacity:.7;
`

const Notification = ({error,message}) => {
 
  return (
    <Note error= {error}>
          <div>{message}</div>
   </Note>
    
  )
}

export default Notification