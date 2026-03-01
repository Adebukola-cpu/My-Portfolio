import React from 'react';

const Project = () => {
    return(
        <section id="project" classNameNameName="min-h-screen py-20 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>

            <div className="grid md:grid-cols-3 gap-8">

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-400">E-Commerce App</h3>
                    <p className="text-gray-400 mb-4">
                        React-based e-commerce app with dynamic cart and local storage.
                    </p>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-400">Printivo Clone</h3>
                    <p className="text-gray-400 mb-4">
                        Responsive business website built with reusable components.
                    </p>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-400">Authentication API</h3>
                    <p className="text-gray-400 mb-4">
                        Secure backend authentication system built with Node.js.
                    </p>
                </div>

            </div>
        </section>
    )

}

export default Project;