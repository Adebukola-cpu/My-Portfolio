import React from 'react';
import { Link } from 'react-router-dom';

function Home () {
return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-4 bg-black/80 backdrop-blur-md">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="text-slate-50 text-9xl">Adebukola Oseni</span>
            </h1>

            <p className="mt-6 text-gray-400 max-w-2xl">
                Frontend & Full-Stack JavaScript Developer building modern,
                responsive and scalable web applications using Next, React and Node.js.
            </p>

            <div className="mt-8 flex gap-4">
            <Link
                to="/project"
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition">
                View My Work
            </Link>

            <Link
                to="/contact"
                className="border border-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 transition">
                Contact Me
            </Link>
            </div>
        </section>
    
)

}
export default Home;