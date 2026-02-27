import React from 'react';

const Navbar = () => {
return (
    <nav className="fixed w-full bg-gray-950/80 backdrop-blur-md border-b border-gray-800 z-50">
        <div className="max-w-screen-xl mx-auto px-4 py-3">
            <div className="flex justify-between items-center">
                <div className="text-white font-bold text-xl">My Portfolio</div>
                <div className="flex space-x-4">
                    <a href="#home" className="text-white hover:text-sky-300 transition-colors">Home</a>
                    <a href="#about" className="text-white hover:text-sky-300 transition-colors">About</a>
                    <a href="#projects" className="text-white hover:text-sky-300 transition-colors">Projects</a>
                    <a href="#contact" className="text-white hover:text-sky-300 transition-colors">Contact</a>
                </div>
            </div>
        </div>


    </nav>
)

}

export default Navbar;