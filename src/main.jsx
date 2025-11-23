import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import ProductPage from './Pages/ProductPage.jsx';
import ServicesPage from './Pages/ServicesPage.jsx';
import Customer_supportPage from './Pages/Customer_supportPage.jsx';
import About_usPage from './Pages/About_usPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },

  // {
  //   path: "/Home",
  //   element: <App />,
  // },

  {
    path: "Product",
    element: <ProductPage/>,
  },

  {
    path: "/Services",
    element: <ServicesPage/>,
  },

  {
    path: "/CustomerSupport",
    element: <Customer_supportPage/>,
  },

  {
    path: "/AboutUs",
    element: <About_usPage/>,
  },

  {
    path: "/Contact",
    element: <App />,
  },

 

]);

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  <RouterProvider router={router} />
)
