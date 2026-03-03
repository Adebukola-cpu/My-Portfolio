import React from 'react';

const Project = () => {
    return(
        <section id="project" classNameNameName="min-h-screen py-20 px-6 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Projects</h2>

            <div className="grid md:grid-cols-3 gap-8">

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-400">E-Commerce App</h3>
                    <p className="text-gray-400 mb-4">
                        Tech Stack: React, Node.js, Express, MongoDB, Firebase

                        Built a complete e-commerce platform with secure authentication and protected routes

                        Implemented shopping cart with user-specific local storage

                        Developed RESTful APIs connecting React frontend to Node backend

                        Integrated JWT-based authentication with automatic session handling

                        Designed product listing, details, and cart pages

                        Optimized application for mobile and desktop responsiveness
                    </p>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-400">Research Work</h3>
                    <p className="text-gray-400 mb-4">
                        Conducted qualitative and quantitative research

                        Measured the impact of Information and Communication Technology in hotel operations

                        Presented findings based on data analysis and user feedback

                        Proposed actionable recommendations for improving ICT integration in the hospitality industry
                    </p>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-400">Authentication API</h3>
                    <p className="text-gray-400 mb-4">
                        Tech Stack: React, Node.js, Express, MongoDB, Firebase

                        Built a complete e-commerce platform with secure authentication and protected routes

                        Implemented shopping cart with user-specific local storage

                        Developed RESTful APIs connecting React frontend to Node backend

                        Integrated JWT-based authentication with automatic session handling

                        Designed product listing, details, and cart pages

                        Optimized application for mobile and desktop responsiveness
                    </p>
                </div>

            </div>
        </section>
    )

}

export default Project;