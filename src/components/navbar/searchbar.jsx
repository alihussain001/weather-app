import React from 'react'
import { Search } from 'react-feather';
import SearchBtn from '../UI/searchBtn';

function Searchbar() {
  return (
  <div className=' flex items-center mt-9 w-full max-w-lg mx-auto gap-2'>
      <div className='flex  items-center w-full bg-gray-800 rounded-md px-3'>
        <Search className='bg-grey-600 ' size={20}/>
        <input
        type='text'
        placeholder='Search for a place '
        className='bg-transparent w-full p-3 focus:outline-none'
        />
    </div>
    <SearchBtn/>
  </div>
        
  )
}

export default Searchbar;