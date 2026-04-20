import React, { useState } from 'react';
import { BookContext } from '../../context/BookProvider';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';

import ListedWishList from '../../Components/listedBooks/ListedWishList';
import ListedBookList from '../../Components/listedBooks/ListedBookList';


const Books = () => {
  const [sortingType,setSortingType] = useState([])
    console.log(sortingType,'sortingType')
  return (
    <div className='container mx-auto '>
    <div className='flex justify-center my-3'>
       <div className="dropdown dropdown-start">
  <div tabIndex={0} role="button" className="btn m-1">Sort by  ⬇️</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li onClick={()=> setSortingType('pages')}><a>Pages</a></li>
    <li onClick={()=> setSortingType('rating')}><a>Rating</a></li>
  </ul>
</div>
    </div>

     <Tabs>
    <TabList>
      <Tab>Read List</Tab>
      <Tab>Wish List</Tab>
    </TabList>

    <TabPanel>
      <h2><ListedBookList sortingType = {sortingType}/></h2>
    </TabPanel>
    <TabPanel>
      <h2> <ListedWishList sortingType = {sortingType}/></h2>
    </TabPanel>
  </Tabs>
    </div>

    
  );
};

export default Books;