import React from 'react'

const Fotter = ({length}) => {
   
     
  return (
   
    <footer >
          <p>{length} list {length === 1 ? "item" : "items"}  </p>
    </footer>

  )
} 
 
export default Fotter