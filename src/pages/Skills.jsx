import React from 'react';

const Skills = () => {
return(
    <section id="skills" class="py-20 bg-gray-900 px-6">
        <div class="max-w-5xl mx-auto">
            <h2 class="text-3xl font-bold mb-10 text-center">Skills</h2>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">

                <div class="bg-gray-800 p-6 rounded-xl">React</div>
                <div class="bg-gray-800 p-6 rounded-xl">JavaScript</div>
                <div class="bg-gray-800 p-6 rounded-xl">TypeScript</div>
                <div class="bg-gray-800 p-6 rounded-xl">Node.js</div>
                <div class="bg-gray-800 p-6 rounded-xl">Express</div>
                <div class="bg-gray-800 p-6 rounded-xl">Firebase</div>
                <div class="bg-gray-800 p-6 rounded-xl">MongoDB</div>
                <div class="bg-gray-800 p-6 rounded-xl">Git & GitHub</div>

            </div>
        </div>
    </section>
)

}
export default Skills;