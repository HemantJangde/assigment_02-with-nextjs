import React from "react";

export default function SurveyorSection() {
  return (
    <section className="py-16 bg-gray-50 relative overflow-hidden bg-cover" style={{
        backgroundImage:
          "url('https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/avlvl_on_sun.webp')", 
      }}>
      <div className="container mx-auto px-4 max-w-5xl text-center">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          Surveyor Available on Saturdays
        </h2>

        {/* Paragraph */}
        <p className="text-gray-700 mb-8 leading-relaxed">
          The County Boilers team understands that arranging a boiler survey
          isn’t always easy during a busy week. That’s why we offer flexible
          home survey appointments and convenient virtual survey options—making
          it easier to get expert advice without disrupting your routine.
          Whether it’s a quick video call or an in-person visit, our experienced
          engineers are here to help you choose the right boiler with
          confidence.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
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

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/avl_on_sudy111.png"
            alt="Surveyor available on Saturdays"
            className="rounded-2xl max-w-4xl w-full h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}