import { Link } from "react-router-dom"




export const Nav =()=>{
    return (
    <nav className="bg-amber-50 -600 text-black py-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center px-4">
        {/* Logo / Magaca */}
        <h1 className="text-2xl font-bold">HodanSite</h1>

        {/* Links */}
        <div className="space-x-6 px-10 py-8">
         <Link to="/" className="hover:text-blue-400">Home</Link>
          <Link to="/about" className="hover:text-blue-400">
            About
          </Link>
          <Link to="/service" className="hover:text-blue-400">
            Service
          </Link>
        </div>
      </div>
    </nav>
    )
}


export default Nav