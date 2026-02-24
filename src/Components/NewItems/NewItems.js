import {ItemsContainer}from './NewItems.style'
import NewItem from './NewItem';

const NewItems = ({data,love}) => {
  return ( 
           <ItemsContainer>
                {
                    data.map(item=>(
                          <NewItem key={item.id}  loveValue={love} item={item} />  
                    ))
                }
           </ItemsContainer>
  )
}

export default NewItems