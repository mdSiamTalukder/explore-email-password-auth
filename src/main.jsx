import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from './layout/Root.jsx'
import Home from './Components/Home/Home.jsx'
import Login from './Components/Login/Login.jsx'
import Register from './Components/Register/Register.jsx'
import SingUP from './Components/SingUP/SingUP.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root, // Root layout component
    children: [
      { index: true, Component: Home }, // Home as the index route
      {path:"login", Component: Login},
      {path:"register", Component: Register},
     { path: "signup", Component: SingUP }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)


