import React from "react";
import Image from "next/image";

const BookBanner = () => {
  return (
    <section className="relative w-full min-h-[80vh] flex overflow-hidden">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/bg-01.jpg')" }}
      />
      
      {/* Content Container */}
      <div className="relative w-full h-full min-h-[80vh] flex">
        
          <div className="flex flex-col lg:flex-row mx-20 h-full">
            {/* Text Block - Left Side */}
            <div className="lg:w-6/12 mb-10 lg:mb-0 py-10 lg:py-20">
              <div className="text-gray-700">
                {/* Title */}
                <h3 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight text-gray-500">
                  Want to Make a Booking or Have a Question?
                </h3>

                {/* Text */}
                <p className="text-xl lg:text-2xl mb-8 leading-relaxed text-gray-600">
                  Call us : <span className="font-semibold text-gray-500">+12 9 8765 4321</span>{" "}
                  or fill out our online booking & inquiry form and we will
                  contact you
                </p>

                {/* Button */}
                <a
                  href="/booking"
                  className="inline-block bg-[#EFA494] hover:bg-[#E89080] text-white font-bold py-4 px-8 text-lg transition duration-300 ease-in-out transform hover:scale-105 shadow-lg"
                >
                  Make an Appointment
                </a>
              </div>
            </div>

            {/* IMAGE BLOCK - Right Side */}
            <div className="lg:w-6/12 h-full min-h-[80vh] lg:absolute lg:right-0 lg:top-0 lg:bottom-0">
              <div className="relative h-full min-h-[400px] lg:min-h-full">
                <Image
                  src="/images/image-04.jpg"
                  alt="Spa treatment room"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                {/* Optional overlay for better text readability on mobile */}
                <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </div>
        
      </div>
    </section>
  );
};

export default BookBanner;