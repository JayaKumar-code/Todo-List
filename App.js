// rafce command 
// npm i colorname -S
import Header from "./Header";
import Content from "./Content";
import Fotter from "./Fotter";
//import styled from 'styled-components'
import {useState} from 'react'
import Additem from "./Additem";
import Searchitem from "./Searchitem";
import { useEffect } from "react";

function App() 
{
  const [items,setitems] = useState( []);
      const handlecheck = (id) => {
             const listitems = items.map((item) =>
               item.id === id ? {...item, checked : !item.checked} : item)
             setitems(listitems)
  
      }

      useEffect ( () => {
        JSON.parse(localStorage.getItem("todo-list") )
      })
      const handledelete = (id) => {
        const listitems = items.filter((item) => item.id!==id )
        setitems(listitems)
        localStorage.setItem("todo-list", JSON.stringify(listitems))
  
      }
      const [newitem,setnewitem] = useState('')
      const [search,setsearch] = useState('')

      const additem = (item) => {

        const id = items.length ? items[items.length-1].id +1 : 1;
        const addnewitem= {id,checked:false,item}
        const listitems = [...items, addnewitem]
        setitems(listitems)
        localStorage.setItem("todo-list", JSON.stringify(listitems))
      }
      const handleSubmit = (e) => {
        e.preventDefault()
        console.log(newitem)
        additem(newitem)
        setnewitem('')
      }
      

  return (
    <div className="App">
      <Header title = "todo list" />
        <Additem 
        newitem = {newitem}
        setnewitem = {setnewitem}
        handleSubmit = {handleSubmit}

        />
        <Searchitem 
        search = {search}
        setsearch = {setsearch}
         />
      <Content 
          items = {items.filter(item  => (item.item.toLowerCase()).includes(search.toLowerCase()))}
          setitems = {setitems}
          handlecheck = {handlecheck}
          handledelete = {handledelete}
      />
      <Fotter
      length ={items.length}
      />
      </div>
     
  );
}

export default App;
