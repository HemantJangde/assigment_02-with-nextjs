"use client"; // if using App Router (app/ directory)
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-b from-sky-100 mt-10 to-white py-16 text-center relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Subheading */}
        <h5 className="text-red-600 font-semibold uppercase tracking-wide text-sm mb-3">
          Proudly Serving Homes in West Sussex and Surrey
        </h5>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 mb-4">
          The Boiler Specialists <br /> You Can Trust
        </h1>

        {/* Supporting Text */}
        <p className="text-gray-700 text-lg mb-8">
          Click the button below to get a FREE quote or speak to one of our qualified experts!
        </p>

        {/* CTA Buttons */}
        <div className="flex justify-center gap-4 mb-12 relative">
          <Link
            href="/boiler-quote/"
            className="bg-red-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition shadow"
          >
            Get an Instant Quote
          </Link>
          <Link
            href="/contact-us/"
            className="bg-blue-900 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-800 transition shadow"
          >
            Speak to Our Experts
          </Link>
        </div>

        {/* Reviews */}
        <div className="flex flex-wrap justify-center gap-6 items-center">
          {/* Google Review Badge */}
          <a
            href="https://www.google.com/search?q=County+Boilers+Ltd"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src="/review-single-badge.webp"
              alt="Google Review Badge"
              width={120}
              height={48}
              className="h-12 w-auto"
            />
          </a>

          {/* Trustpilot Widget */}
          <iframe
            title="Customer reviews powered by Trustpilot"
            src="https://widget.trustpilot.com/trustboxes/56278e9abfbbba0bdcd568bc/index.html?templateId=56278e9abfbbba0bdcd568bc&businessunitId=617fa4d7e21e8d3abf3a2948#locale=en-GB&styleHeight=52px&styleWidth=100%25"
            style={{ height: "52px", width: "200px", border: "none" }}
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Hero Image */}
      <div className="mt-10">
        <Image
          src="/heroimg.png" // coming from /public
          alt="Hero Image"
          width={10000}
          height={500}
        />
      </div>
    </section>
  );
}
