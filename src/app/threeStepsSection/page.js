import React from "react";

export default function ThreeSteps() {
  return (
    <section
      id="our_process"
      className="relative bg-cover bg-center p-20"
      style={{
        backgroundImage:
          "url('https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/three_smpl_step.webp')",
      }}
    >
      <div className="container mx-auto px-4 text-center text-white">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Get the Answer You Want in Just Three Simple Steps
        </h2>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <a
            href="/boiler-quote/"
            className="bg-white text-red-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100 transition"
          >
            GET AN INSTANT QUOTE
          </a>
          <a
            href="/contact-us/"
            className="bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-blue-900 transition"
          >
            SPEAK TO OUR EXPERTS
          </a>
        </div>

        {/* Steps container */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative">
          {/* Step 1 */}
          <div className="flex items-center gap-4 text-left bg-white text-gray-800 rounded-xl shadow-md p-5 max-w-xs">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-blue-900 flex items-center justify-center">
                <img
                  src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/stp_1.png"
                  alt="Step 1"
                  className="w-10 h-10"
                />
              </div>
              <span className="mt-2 font-bold text-blue-900">01</span>
            </div>
            <div>
              <h5 className="font-semibold mb-1">
                Use Our Straightforward Online Tool
              </h5>
              <p className="text-sm text-gray-600">
                Click the Instant Quote button to begin the process with no
                strings attached.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-center gap-4 text-left bg-white text-gray-800 rounded-xl shadow-md p-5 max-w-xs">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-blue-900 flex items-center justify-center">
                <img
                  src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/stp_2.png"
                  alt="Step 2"
                  className="w-10 h-10"
                />
              </div>
              <span className="mt-2 font-bold text-blue-900">02</span>
            </div>
            <div>
              <h5 className="font-semibold mb-1">Get A Free Online Quote</h5>
              <p className="text-sm text-gray-600">
                Fill in a few details to submit an enquiry or get a fixed price
                quote. You’re under no obligation to accept.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-center gap-4 text-left bg-white text-gray-800 rounded-xl shadow-md p-5 max-w-xs">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-blue-900 flex items-center justify-center">
                <img
                  src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/stp_3.png"
                  alt="Step 3"
                  className="w-10 h-10"
                />
              </div>
              <span className="mt-2 font-bold text-blue-900">03</span>
            </div>
            <div>
              <h5 className="font-semibold mb-1">
                Schedule A Call Or Buy Online
              </h5>
              <p className="text-sm text-gray-600">
                Whether you’re happy to buy online or would like to speak to
                someone first, we have the option for you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}