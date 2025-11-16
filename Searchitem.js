


import React from 'react'

const Searchitem = ({search, setsearch}) => {
  return (
    <form className='searchForm' onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search">search</label>
        <input 
            type="text"
            id='search'
            role='searchbox'
            placeholder='search items'
            value={search}
            onChange={(e) => setsearch(e.target.value)}
         />
    </form>
  )
}

export default Searchitem