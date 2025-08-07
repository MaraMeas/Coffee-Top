import React, { forwardRef } from 'react';

const Location = forwardRef((props, ref) => {
  return (
    <section ref={ref} className="bg-white py-16 px-4" id="location">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="w-full h-80">
          <iframe
            title="Cafe Location"
            className="w-full h-full rounded-lg shadow-lg"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.514708772586!2d104.89022921533412!3d11.54379129180413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109515c8d3487b1%3A0xa0c6b1e6b0e1dc7a!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1662730047860!5m2!1sen!2skh"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-3xl font-bold">Visit Our Cafe</h2>
          <p className="text-gray-600">
            Come and enjoy the finest coffee Top in Phnom Penh. We're located in the heart of the city.
          </p>
          <div>
            <p className="text-lg font-semibold">📍 Address</p>
            <p className="text-gray-700">123 Coffee Top, Phnom Penh, Cambodia</p>
          </div>
          <div>
            <p className="text-lg font-semibold">📞 Phone</p>
            <p className="text-gray-700">+855 96 488 520</p>
          </div>
          <div>
            <p className="text-lg font-semibold">🕒 Hours</p>
            <p className="text-gray-700">Mon - Sun: 7:00 AM - 9:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
});

export default Location;
