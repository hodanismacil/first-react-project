import { Outlet } from "react-router-dom";
import Nav from "./navbar";
import Footer from "./footer";


const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-grow">
        <Outlet/> {/* Meesha pages-ku soo galayaan */}
      </main>
      <Footer />
    </div>
  );
};


export default Layout