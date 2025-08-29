"use client"; 
import  { useState } from "react";

export default function VideoSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="bg-white py-16 text-center relative">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
        Watch Our Video
      </h2>

      {/* Video Thumbnail with Play Button */}
      <div className="relative inline-block max-w-4xl w-full cursor-pointer">
        <img
          src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/05/Screenshot_1.png"
          alt="Video Thumbnail"
          className="rounded-lg shadow-lg w-full h-auto"
          onClick={() => setIsOpen(true)}
        />

        {/* Play Button Overlay */}
        <button
          onClick={() => setIsOpen(true)}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-700 transition">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 ml-1"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </button>
      </div>

      {/* Modal Popup */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="relative w-11/12 md:w-3/4 lg:w-1/2">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-white text-3xl font-bold"
            >
              &times;
            </button>

            {/* Video Player */}
            <video
              src="https://wbt-public.b-cdn.net/County%20Boiler/Russell%20Homepage%20video.mp4"
              controls
              autoPlay
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
}