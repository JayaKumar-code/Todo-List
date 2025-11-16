
import React from 'react'
import Itemslist from './Itemslist';
// import styled from 'styled-components'

  const Content = ({items,setitems,handlecheck,handledelete}) => {
    

    return  (
       <main>
        {(items.length) ? (
             <Itemslist 
             items = {items}
          setitems = {setitems}
          handlecheck = {handlecheck}
          handledelete = {handledelete}
             />
          ) : (
            <p>your list is empty</p>
          )}
       </main> 
       
    );

  }

export default Content