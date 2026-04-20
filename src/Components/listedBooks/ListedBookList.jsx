import React, { useContext } from 'react';
import { BookContext } from '../../context/BookProvider';
import BookCard from '../Shared/ui/BookCard';

const ListedBookList = ({sortingType}) => {
   const {storeBooks} = useContext(BookContext);
    console.log(storeBooks,"bookcontext");
     if(storeBooks.length === 0 ) {
      return <div>
        <h2 className='font-bold'> No read list data found</h2>
      </div>
    }
  return (
    <div>
     <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
      {
        storeBooks.map((book,ind) => (
          <BookCard key={ind} book={book}/>
        ))
      }
     </div>
    </div>
  );
};

export default ListedBookList;