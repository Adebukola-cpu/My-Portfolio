import React from "react";

const Footer = () => {
    return(
        <footer className="bg-black/100 backdrop-blur-md border-t border-gray-800 py-6 ">
            <div className="max-w-screen-xl mx-auto text-center text-gray-400">
                &copy; {new Date().getFullYear()} Adebukola Oseni. All rights reserved.
            </div>
        </footer>
    )
}
    export default Footer;
