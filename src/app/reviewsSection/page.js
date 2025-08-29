"use client"; 
import { useState } from "react";


const reviews = [
  {
    name: "Mike Jackson",
    avatar: "M",
    verified: true,
    stars: 5,
    text: "Russell and Adrian have done a fantastic job of replacing our boiler. Russell listened to what we wanted and made sure everything would fit before installation, then both he and Adrian...",
  },
  {
    name: "Caroline Klamm",
    avatar: "C",
    verified: true,
    stars: 5,
    text: "County Boilers came to our rescue when our boiler was condemned. Extremely knowledgeable and good value for money. Both Russ and Adrian were friendly and kept everything...",
  },
  {
    name: "Wendy Speller",
    avatar: "W",
    verified: true,
    stars: 5,
    text: "Calm, efficient and fantastic value for money. People who know what they're doing and do it well. Have used County Boilers Ltd twice now and been equally impressed both times.",
  },
];

export default function ReviewsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((current - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent((current + 1) % reviews.length);

  return (
    <section className="py-16 bg-white text-center">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold text-[#004a7c] mb-12">
        Check Out Our Customer <br /> Reviews and Feedback
      </h2>

      {/* Review Cards */}
      <div className="relative flex items-center justify-center">
        <button
          onClick={prev}
          className="absolute left-0 md:-left-12 bg-gray-100 p-2 rounded-full shadow hover:bg-gray-200"
        >
          ◀
        </button>

        <div className="flex space-x-6 overflow-hidden w-full max-w-5xl justify-center">
          {reviews.map((review, index) => (
            <div
              key={index}
              className={`w-80 p-6 bg-white rounded-xl shadow transition-opacity duration-500 ${
                index === current ? "opacity-100" : "opacity-40 hidden md:block"
              }`}
            >
              {/* Avatar + Name */}
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-lg font-bold text-white mr-3">
                  {review.avatar}
                </div>
                <div className="text-left">
                  <p className="font-semibold">{review.name}</p>
                  {review.verified && (
                    <span className="text-blue-500 text-sm">✔ Verified</span>
                  )}
                </div>
              </div>

              {/* Stars */}
              <div className="flex mb-3">
                {Array.from({ length: review.stars }).map((_, i) => (
                  <span key={i} className="text-yellow-500 text-lg">
                    ★
                  </span>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-sm mb-3">{review.text}</p>
              <button className="text-blue-600 font-semibold text-sm">
                READ MORE
              </button>

              {/* Google Logo */}
              <div className="mt-3 flex justify-end">
                <img
                  src="https://www.google.com/favicon.ico"
                  alt="Google"
                  className="w-5 h-5"
                />
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={next}
          className="absolute right-0 md:-right-12 bg-gray-100 p-2 rounded-full shadow hover:bg-gray-200"
        >
          ▶
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full ${
              i === current ? "bg-[#004a7c]" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

      {/* CTA Button */}
      <div className="mt-8">
        <button className="px-6 py-3 bg-[#004a7c] text-white font-semibold rounded-lg shadow hover:bg-[#003459]">
          READ MORE REVIEWS
        </button>
      </div>
    </section>
  );
}