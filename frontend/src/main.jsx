import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import './index.css'
import Login from './Components/Login/Login.jsx'
import Room from './Components/Room/Room.jsx'

const router = createBrowserRouter([
  {path: "/", element: <Login/>},
  {path: "/room/:roomId", element: <Room/>}
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)
