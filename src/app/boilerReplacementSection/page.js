

export default function BoilerReplacementSection() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left - Image */}
        <div className="flex justify-center">
          <img
            src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/new_replacement.webp"
            alt="New & Replacement Boilers"
            className="rounded-2xl shadow-lg max-w-full h-auto"
          />
        </div>

        {/* Right - Content */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            New & Replacement Boilers Fitted
          </h2>

          <p className="text-gray-600 mb-4">
            Trust the experienced team at County Boilers to fit the latest 
            A-rated gas boilers for superior efficiency and performance. 
            As approved installers, we fit Worcester Bosch, Vaillant, 
            Glowworm, Ideal and Baxi boilers – all recommended for 
            reliability and durability.
          </p>

          <p className="text-gray-600 mb-6">
            If you need an emergency boiler fitted quickly, we can help 
            with a fast response. Choose us to fit your new boiler – we 
            provide competitive quotes and first-class workmanship.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              href="/boiler-quote/"
              className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition"
            >
              Get an instant quote
            </a>
            <a
              href="/contact-us/"
              className="bg-blue-800 hover:bg-blue-900 text-white font-semibold px-6 py-3 rounded-lg shadow-md transition"
            >
              Speak to our Experts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}