import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
return (
    <nav className="fixed w-full bg-gray-950/80 backdrop-blur-md border-b border-gray-800 z-50">
        <div className="max-w-screen-xl mx-auto px-4 py-3">
            <div className="flex justify-between items-center">
                <div className="text-white font-bold text-xl">My Portfolio</div>
                <div className="flex space-x-4">
                    <Link className="text-white hover:text-sky-300 transition-colors" to="/">Home</Link>
                    <Link className="text-white hover:text-sky-300 transition-colors" to="/about">About</Link>
                    <Link className="text-white hover:text-sky-300 transition-colors" to="/skills">Skills</Link>
                    <Link className="text-white hover:text-sky-300 transition-colors" to="/project">Projects</Link>
                    <Link className="text-white hover:text-sky-300 transition-colors" to="/contact">Contact</Link>
                </div>
            </div>
        </div>


    </nav>
)

}

export default Navbar;