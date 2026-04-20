import React, { createContext, useState } from 'react';
import { toast } from 'react-toastify';


export const BookContext = createContext()
const BookProvider = ({children}) => {

  const [storeBooks,setStoreBooks] = useState([]);
  const [wishList,setWishList] = useState([]);
  const handleMarkAsRead = (currentBook) => {
    // step-01: store book id/store book object
       
       const isExistBook = storeBooks.find(book => book.bookId === currentBook.bookId) ;
       if(isExistBook) {
        toast.error('The Book is already exist')
       } else {
        setStoreBooks([...storeBooks,currentBook]);
        toast.success(`${currentBook.bookName} is added to read list`)

       }
    // step-02: where to store
    // step-03: array or collection
    // step-04: if the book is already exist them show a alert or toast
    // step-05: if not then add the book in the array or collection
  };
   const handleWishList = (currentBook) => {
    // step-01: store book id/store book object

      const isExistInReadList = storeBooks.find((book) => book.bookId === currentBook.bookId) ;
      if(isExistInReadList) {
        toast.error("This book is already in read list");
        return
      }
       
       const isExistBook = wishList.find(book => book.bookId === currentBook.bookId) ;
       if(isExistBook) {
        toast.error('The Book is already exist')
       } else {
        setWishList([...wishList,currentBook]);
        toast.success(`${currentBook.bookName} is added to wish list`)

       }

       console.log(currentBook,storeBooks,'books')
    // step-02: where to store
    // step-03: array or collection
    // step-04: if the book is already exist them show a alert or toast
    // step-05: if not then add the book in the array or collection
  }
  const data = {
  storeBooks,setStoreBooks,handleMarkAsRead,wishList,setWishList,handleWishList
}
  return <BookContext.Provider value={data}>
    {children}
  </BookContext.Provider>
};

export default BookProvider;