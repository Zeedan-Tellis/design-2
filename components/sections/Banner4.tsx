import React from 'react';

const Banner4 = () => {
  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-24 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: "url('/images/banner-4.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0"></div>
      
      <div className="relative max-w-4xl mx-auto text-center text-white z-10">
        <h3 className="text-3xl md:text-6xl font-bold mb-4">Welcome to Spa Magic.</h3>
        <h3 className="text-3xl md:text-6xl font-bold mb-8">We Manufacture Beauty</h3>
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
          Donec vel sapien augue integer urna turpis cursus porta, mauris augue at luctus dolor 
          velna auctor congue pretium ipsum porta justo integer
        </p>
        <a 
          href="/booking" 
          className="inline-block bg-[#efa494] hover:bg-transparent border-1 border-[#efa494] text-white hover:text-[#efa494] font-medium py-3 px-8 transition duration-400 transform hover:scale-105"
        >
          Book an Appointment
        </a>
      </div>
    </section>
  );
};

export default Banner4;