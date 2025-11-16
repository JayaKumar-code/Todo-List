import React from 'react'
import Lineitems from './Lineitems'

const Itemslist = ({items,setitems,handlecheck,handledelete}) => {
  return (
     <ul>
            {items.map((item) => (
              <Lineitems
              item = {item}
              key = {item.id}
          setitems = {setitems}
          handlecheck = {handlecheck}
          handledelete = {handledelete}
              />

            ))} 
          </ul>

  )
}

export default Itemslist