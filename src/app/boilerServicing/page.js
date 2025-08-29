
export default function BoilerServicing() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/annual_blr_servicing.webp"
            alt="Annual Boiler Servicing"
            className="rounded-2xl max-w-sm md:max-w-md w-full h-auto object-contain"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Book Your Annual Boiler Servicing
          </h2>

          <p className="text-gray-700 mb-4">
            When we service your boiler, we check for leaks and corrosion to
            ensure the safety of your system. Our professional engineers can
            also spot potential weaknesses early to avoid boiler breakdowns.
          </p>

          <p className="text-gray-700 mb-6">
            A regular maintenance check increases the longevity and efficiency
            of your boiler, so ask us to service your heating every 12 months to
            keep everything running smoothly. As an additional service, we send
            out annual reminders to help you keep on top of yearly boiler
            maintenance.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="/boiler-quote/"
              className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
            >
              Get an instant quote
            </a>
            <a
              href="/contact-us/"
              className="px-6 py-3 bg-red-600 text-white rounded-xl shadow hover:bg-red-700 transition"
            >
              Speak to our Experts
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}