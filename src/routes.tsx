
import { createBrowserRouter,Outlet } from "react-router-dom";
import Home from "./components/pages/home";
import { About } from "./components/pages/about";
import Layout from "./components/pages/layout";
import Service from "./components/pages/service";
import Nav from "./components/pages/navbar";
import Footer from "./components/pages/footer";




export const  Router=()=>{
    return(
        <div>
            <Nav/>
            <Outlet/>
           <Footer/>
        </div>
    )
}   

export const router=createBrowserRouter([
    {
        path:'/',
        element:<Router/>,
        children:[
            {
                index:true,
                element:<Home/>
            },
            {
                path:"about",
                element:<About/>
            },
            {
                path:"service",
                element:<Service/>
            }
        ]
    },

])