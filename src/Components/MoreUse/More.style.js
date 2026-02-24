import styled from "styled-components"
import { device } from "../../styles/Theme"
export const Container = styled.div`
    margin:0 auto;   
    width:90vw;
    max-width:1400px;
    padding:0 .5rem 0;
    background:${(prop)=>prop.theme.colors.bg};
    
    &.active {
        filter: blur(3px);
        opacity: .8;
    }

    @media(${device.mobile}){
        padding:0 1rem 0;
    }
`

export const ShoppingIcon = styled.span`
position:relative;
&::before {
    content: '${(prop)=>prop.cardItems}';
    height: 13px;
    width: 13px;
    right: -9px;
    top: -6px;
    background: red;
    border-radius: 50%;
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: .5rem;
}
&.empty::before {
    display:none;
}
`