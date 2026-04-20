import React, { useContext } from 'react';
import { BookContext } from '../../context/BookProvider';
import BookCard from '../Shared/ui/BookCard';

const ListedWishList = () => {
   const {wishList} = useContext(BookContext);
    console.log(wishList,"bookcontext");

    if(wishList.length === 0 ) {
      return <div>
        <h2 className='font-bold'> No wish list data found</h2>
      </div>
    }
  return (
    <div>
     <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
      {
        wishList.map((book,ind) => (
          <BookCard key={ind} book={book}/>
        ))
      }
     </div>
    </div>
  );
};

export default ListedWishList;