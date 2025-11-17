import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import './Styles/global.css'
import UserRoot from './layouts/UserRoot';
import Register from './components/Register';
import Login from './components/Login';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import BudgetPage from './pages/BudgetPage';
import MonthlyReport from './pages/MonthlyReport';
import ExpensePage from './pages/ExpensePage';


const router = createBrowserRouter([
  {
    path:"/",
    element:<UserRoot/>,
    children:[
{
  path:"/signup",
  element:<Register/>
},
{
  path:"/login",
  element:<Login/>
},
{
  path:"/home",
  element:<HomePage/>
},
{
  path:"/category",
  element:<CategoryPage/>
},
{
  path:"/budget",
  element:<BudgetPage/>
},
{
  path:"/report",
  element:<MonthlyReport/>
},
{
  path:"/expense",
  element:<ExpensePage/>
},
    ]
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
