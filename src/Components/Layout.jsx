import Footer from "./SubComponets/Footer";
import Header from "./SubComponets/Header";
import { Outlet } from "react-router-dom";
export default function Layout(){
    return(
        <div 
            className="text-white min-vh-100"
            style={{ backgroundColor:'#000814' }}
        >
            <Header/>
            <Outlet/>
            <Footer/>
        </div>
    )
}