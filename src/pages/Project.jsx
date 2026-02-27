import React from 'react';

const Project = () => {
    return(
        <section id="projects" class="py-20 px-6 max-w-6xl mx-auto">
            <h2 class="text-3xl font-bold mb-12 text-center">Projects</h2>

            <div class="grid md:grid-cols-3 gap-8">

                <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 class="text-xl font-bold mb-3">E-Commerce App</h3>
                    <p class="text-gray-400 mb-4">
                        React-based e-commerce app with dynamic cart and local storage.
                    </p>
                </div>

                <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 class="text-xl font-bold mb-3">Printivo Clone</h3>
                    <p class="text-gray-400 mb-4">
                        Responsive business website built with reusable components.
                    </p>
                </div>

                <div class="bg-gray-900 border border-gray-800 rounded-2xl p-6">
                    <h3 class="text-xl font-bold mb-3">Authentication API</h3>
                    <p class="text-gray-400 mb-4">
                        Secure backend authentication system built with Node.js.
                    </p>
                </div>

            </div>
        </section>
    )

}

export default Project;