import React from 'react';

const Contact = () => {

    
    return (
        <section id="contact" className="min-h-screen py-20 px-6 bg-gray-900">
            <div className="max-w-5xl mx-auto">
                <h2 className="text-3xl font-bold mb-10 text-center text-white">Contact Me</h2>
                <p className="text-gray-400 text-center mb-10">
                    I'm open to new opportunities and collaborations. Feel free to reach out to me via email or connect with me on LinkedIn.
                </p>
                <div className="flex justify-center gap-6">
                    <button
                        onClick={() =>
                            window.open(
                                "https://mail.google.com/mail/?view=cm&fs=1&to=bukoloseni97@gmail.com",
                                "_blank"
                            )
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
                    >
                        Email Me
                    </button>
                    
                    <a href="https://linkedin.com/in/bukola-oseni-428471306" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                        LinkedIn
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Contact;