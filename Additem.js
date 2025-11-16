import React from 'react'
import { FaPlus } from 'react-icons/fa'
import {useRef} from 'react'
const Additem =  ( {newitem,setnewitem,handleSubmit}) => {
  const inputref = useRef()
  return (
    <form className='addForm' onSubmit={handleSubmit}>
        <label htmlFor="addItem"> Add item</label>
        <input 
        type="text"
        ref={inputref}
        autoFocus
        placeholder='add item'
        required 
        value={newitem}
        onChange={ (e) => setnewitem(e.target.value)}  
        />
        <button 
        
        type='submit'
        aria-label='add item'
        onClick={() => inputref.current.focus()}
        >
            <FaPlus />

        </button>

    </form>    
    
  )
}

export default Additem