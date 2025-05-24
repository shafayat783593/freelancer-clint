import React, { useState } from "react";
import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router";
import logo from "../.././assets/logo.png"
const Footer = () => {
    const [showModal, setShowModal] = useState(false);

    return (
        <footer className="bg-base-200 text-base-content dark:bg-gray-900 dark:text-white mt-16 px-20 py-30 relative">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="space-y-10">
                    <Link className=' flex font-bold text-center items-center' to="/">
                        <img className='w-[70px]' src={logo} alt="Logo" />
                        <h1 className='text-xl'>Freelance Task</h1>
                    </Link>

                    <div className="text-center md:text-left">
                        <p>Email: <a className="link link-hover" href="mailto:info@example.com">sshapa17@gmail.com</a></p>
                        <p>Phone: <a className="link link-hover" href="tel:+11234567890">01890486365</a></p>
                    </div>
                </div>

             
             


             
                <div>
                    <button onClick={() => setShowModal(true)} className="link link-hover text-blue-500 text-3xl underline ">Terms & Conditions</button>
                </div>

           
                <div className="flex gap-4">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                        <FaFacebook className="w-6 h-6 hover:text-primary" />
                    </a>
                    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                        <FaTwitter className="w-6 h-6 hover:text-primary" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin className="w-6 h-6 hover:text-primary" />
                    </a>
                </div>
            </div>

   
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
                    <div className="bg-white max-w-2xl p-6 rounded-lg overflow-y-auto h-[80vh] relative">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-2 right-4 text-xl font-bold dark:text-black cursor-pointerb"
                        >
                            ✕
                        </button>
                        <h2 className="text-2xl font-bold mb-4">Terms & Conditions</h2>
                        <div className="space-y-4 text-sm text-gray-700">
                            <p><strong>1. Acceptance:</strong> By using this platform, you agree to our terms.</p>
                            <p><strong>2. Description:</strong> This site connects clients with freelancers for task-based work.</p>
                            <p><strong>3. Accounts:</strong> Users must be 18+ and responsible for their own accounts.</p>
                            <p><strong>4. Tasks:</strong> Tasks must comply with legal standards and platform rules.</p>
                            <p><strong>5. Payments:</strong> We may charge fees. Disputes are resolved between users.</p>
                            <p><strong>6. Restrictions:</strong> No spam, illegal activity, or harassment allowed.</p>
                            <p><strong>7. IP:</strong> You own your content, but we may promote it on the platform.</p>
                            <p><strong>8. No Guarantee:</strong> We don’t guarantee success, quality, or payment.</p>
                            <p><strong>9. Updates:</strong> Terms may change. Continued use means you accept changes.</p>
                            <p><strong>10. Contact:</strong> Email us at <a className="link" href="https://mail.google.com">sshapa17@gmail.com</a>.</p>
                        </div>
                    </div>
                </div>
            )}
        </footer>
    );
};

export default Footer;
