import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";
import HomePage from "../pages/HomePage/HomePage";
import Books from "../pages/Books/Books";
import Errorpage from "../pages/Errorpage/Errorpage";
import BookDetails from "../pages/BookDetails/BookDetails";
// import BookDetails from "../pages/BookDetails/BookDetails";


export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        element: <HomePage/>
      },
      {
        path: '/books',
        Component: Books
      },
      {
        path: '/bookDetails/:bookId',
        loader: () => fetch('/booksData.json'),
        Component: BookDetails,
        HydrateFallback: () => <div>Loading...</div>
      }
    ],
    errorElement: <Errorpage></Errorpage>
  },

])