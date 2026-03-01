import React, { useEffect, useState } from "react";
import Radiant from "../assets/Radiant.png";
import { Link } from "react-router-dom";

const roles = [
    "Frontend Developer",
    "Full-Stack JavaScript Developer",
    "React & Node Specialist",
    "Modern Web Architect",
];

function Hero() {
    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [roleIndex, setRoleIndex] = useState(0);

    // Typing Effect
    useEffect(() => {
        const currentRole = roles[roleIndex];
        if (index < currentRole.length) {
            const timeout = setTimeout(() => {
                setText((prev) => prev + currentRole[index]);
                setIndex(index + 1);
            }, 70);
            return () => clearTimeout(timeout);
        } else {
            setTimeout(() => {
                setText("");
                setIndex(0);
                setRoleIndex((prev) => (prev + 1) % roles.length);
            }, 1500);
        }
    }, [index, roleIndex]);

    return (
        <section className="relative min-h-screen flex items-center justify-center bg-gray-950 overflow-hidden px-6">

            {/* Gradient Glow Background */}
            <div className="absolute w-[500px] h-[500px] bg-blue-600/30 blur-[120px] rounded-full top-[-100px] left-[-100px]"></div>
            <div className="absolute w-[400px] h-[400px] bg-purple-600/30 blur-[120px] rounded-full bottom-[-100px] right-[-100px]"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 max-w-6xl w-full">

                {/* LEFT CONTENT */}
                <div className="flex-1 text-center md:text-left">
                    <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                        Hi, I'm <span className="text-blue-500">Adebukola</span>
                    </h1>

                    <h2 className="mt-4 text-xl md:text-2xl text-gray-300 h-8">
                        {text}
                        <span className="animate-pulse">|</span>
                    </h2>

                    <p className="mt-6 text-gray-400 max-w-lg">
                        I build modern, responsive and scalable web applications
                        using React, Next.js and Node.js. Focused on performance,
                        clean code and beautiful user experiences.
                    </p>

                    <div className="mt-8 flex gap-4 justify-center md:justify-start">
                        <Link
                            to="/project"
                            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl shadow-lg shadow-blue-600/40 transition duration-300"
                        >
                            View My Work
                        </Link>

                        <Link
                            to="/contact"
                            className="border border-blue-600 px-6 py-3 rounded-xl hover:bg-blue-600 transition duration-300 text-white"
                        >
                            Contact Me
                        </Link>
                    </div>
                </div>

                {/* RIGHT IMAGE */}
                <div className="flex-1 flex justify-center">
                    <img
                        src={Radiant}
                        alt="Adebukola"
                        className="w-72 md:w-96 rounded-2xl shadow-2xl shadow-blue-600/30 animate-float"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero;