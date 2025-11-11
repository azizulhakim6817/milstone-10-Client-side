import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "./layouts/RootLayout";
import Home from "./component/Home/Home";
import AllProducts from "./component/AllProducts/AllProducts";
import Login from "./component/Login/Login";
import Register from "./component/Register/Register";
import AuthProvider from "./context/AuthProvider";

import MyBids from "./component/MyBids/MyBids";
import MyProducts from "./component/MyProducts/MyProducts";
import ProductDetails from "./component/ProductDetails/ProductDetails";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/allProducts",
        Component: AllProducts,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/mypProducts",
        element: <MyProducts />,
      },
      {
        path: "/myBids",
        element: <MyBids />,
      },
      {
        path: "/productDetails/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/product/${params.id}`),
        element: <ProductDetails />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>
);
