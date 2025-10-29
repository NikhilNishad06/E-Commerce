import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import About from "./components/About.jsx";
import Product from "./components/Product.jsx";
import Contact from "./components/Contact.jsx";
import { store } from "./app/store.js";
import { Provider } from "react-redux";
import ViewProduct from "./components/ViewProduct.jsx";
import Cart from "./components/Cart.jsx";

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        path: "",
        element: <App />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "product",
        element: <Product />,
      },

      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "viewProduct/:id",
        element: <ViewProduct />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>
);
