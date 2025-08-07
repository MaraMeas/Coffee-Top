import React, { forwardRef } from 'react';

const Footer = forwardRef(({ onAboutClick }, ref) => {
    return (
        <> 
            <footer ref={ref} className="bg-[#323030] text-white py-6 px-4 mt-10">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                    {/* Logo and Description */}
                    <div>
                        <h1 className="text-xl font-bold text-amber-500">Coffee Top</h1>
                        <p className="mt-2 text-gray-300">
                            Discover the finest coffee blends from around the world. 
                            At Coffee Top, we bring you a unique coffee experience that awakens your senses and warms your soul.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h2 className="font-semibold text-white mb-2">Quick List</h2>
                        <ul className="space-y-1 text-gray-400">
                            <li><a href="#" className="hover:text-amber-500">Home</a></li>
                            <li><a href="#" className="hover:text-amber-500">Menu</a></li>
                            <li><a href="#" className="hover:text-amber-500">About</a></li>
                            <li><a href="#" className="hover:text-amber-500">Contact</a></li>
                            <li><a href="#" className="hover:text-amber-500">Location</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h2 className="font-semibold text-white mb-2">Contact Us</h2>
                        <p className="text-gray-400"> 📍 Phnom Penh, Cambodia</p>
                        <p className="text-gray-400"> 📞 +855 96 488 520</p>
                        <p className="text-gray-400"> 📧 info@coffeetop.com</p>
                    </div>
                </div>

                {/* Bottom line */}
                <div className="border-t border-gray-400 mt-6 pt-4 text-center text-gray-400 text-xs">
                    &copy; {new Date().getFullYear()} Coffee Top. Go Up Together
                    <span className="ml-2 cursor-pointer hover:text-amber-500" onClick={onAboutClick}>
                        / About Us
                    </span>
                </div>
            </footer>
        </>
    );
});

export default Footer;