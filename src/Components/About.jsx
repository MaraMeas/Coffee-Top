

// About.jsx
import React from 'react';

const About =() => {
  // Component logic here
  return (
    <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-brown-800">About Our Coffee</h2>
         <p className="text-gray-700 text-lg leading-relaxed mb-6">
           At <strong>Coffee Top</strong>, we believe coffee is more than just a drink — it's an experience. 
           From the farms to your cup, we source our beans ethically and roast them with care to bring out the best flavors.
         </p>
         <p className="text-gray-700 text-lg leading-relaxed mb-6">
           Whether you enjoy a bold espresso or a smooth latte, our coffee is crafted to energize and inspire.
           Come in, sit back, and enjoy the aroma, the taste, and the moment.
         </p>
         <img 
           src="https://cursoslibres.url.edu.gt/wp-content/uploads/2021/11/Introduccion-al-cafe-scaled.jpg" 
           alt="Coffee beans" 
          className="rounded-lg shadow-md w-full h-auto mt-8"
         />
      </div>
  );
};
export default About;

