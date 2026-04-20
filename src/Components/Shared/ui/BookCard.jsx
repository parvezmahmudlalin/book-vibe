import React from 'react';
import { CiStar } from 'react-icons/ci';
import { Link } from 'react-router';

const BookCard = ({book}) => {
  return (
        <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100 w-96 shadow-sm container mx-auto">
  <figure className='p-6 h-60'>
    <img
      src={book.image}
      alt="Shoes"  className='rounded-xl w-full h-full object-cover'/>
  </figure>
  <div className="card-body">
   <div className='flex items-center gap-2'>
     {
      book.tags.map((tag,ind) => <div className="badge text-green-500 bg-green-100 font-bold text-lg" key={ind}>{tag}</div> )
    }
   </div>
    <h2 className="card-title text-2xl">{book.bookName} </h2>

    <p className='font-semibold text-lg'>{book.author}</p>
    <div className="card-actions justify-between border-t border-dashed border-gray-300 pt-4 text-xl">
      <div className="font-semibold">{book.category}</div>
      <div className="flex gap-2 items-center">{book.rating} <CiStar /> </div>
    </div>
  </div>
</Link>
  );
};

export default BookCard;