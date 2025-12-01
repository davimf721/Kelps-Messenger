import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../../layouts/AppLayout.jsx";

import Home from "../../pages/Home.jsx";
import Login from "../../pages/Login.jsx";
import Register from "../../pages/Register.jsx";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/home", element: <Home /> },
    ],
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> }
]);
