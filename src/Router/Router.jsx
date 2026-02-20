import { createBrowserRouter } from "react-router-dom";
import Layout from "../Components/Layout";

import Home from "../Pages/Home";


export const Router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path:"/",
        element: <Home/>
      }
    ]
  }
])