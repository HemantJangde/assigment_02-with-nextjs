
export default function ExperiencedEngineersSection() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left - Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Experienced Gas Boiler Engineers
          </h2>

          <p className="text-gray-600 mb-4">
            All our engineers are Gas Safe Registered and qualified. Our team boasts extensive experience – 
            we have seen every type of boiler issue over the years. Every customer call is answered; we 
            promise to get back to you and not leave you waiting for a response.
          </p>

          <p className="text-gray-600 mb-6">
            For energy-efficient new boilers installed in Crawley, Horsham, Horley, East Grinstead, Southwater, 
            Dorking and the surrounding areas of Sussex and Surrey, get in touch with us.
          </p>

          {/* Logo badges */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <img src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/gas_safe.png" alt="Gas Safe" className="h-12 object-contain" />
            <img src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/checkatrade.png" alt="Checkatrade" className="h-12 object-contain" />
            <img src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/rated_people.png" alt="Rated People" className="h-12 object-contain" />
            <img src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/trustpilot.png" alt="Trustpilot" className="h-10 object-contain" />
            <img src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/worcester-1.png" alt="Worcester Bosch" className="h-10 object-contain" />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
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

        {/* Right - Image */}
        <div className="flex justify-center">
          <img
            src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/exp_gas_blr.webp"
            alt="Gas Boiler Engineers"
            className="rounded-2xl  max-w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}