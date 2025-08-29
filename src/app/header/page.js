
"use client"; 
import{ useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-sky-50 shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center px-4 py-3 ">
        {/* Logo */}
        <a href="/" className="flex items-center">
          <img
            src="https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/Logo.png"
            alt="County Boilers Ltd"
            className="h-12 w-auto"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 text-sm font-semibold text-gray-800 relative">
          {/* About Us Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown("about")}
              className="hover:text-blue-600 flex items-center"
            >
              About Us ▾
            </button>
            {openDropdown === "about" && (
              <div className="absolute left-0 mt-2 w-40 bg-white border rounded-lg shadow-lg py-2 z-50">
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Our Story</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Team</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Careers</a>
              </div>
            )}
          </div>

          <a href="#" className="hover:text-blue-600">New Boilers</a>

          {/* Heating Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown("heating")}
              className="hover:text-blue-600 flex items-center"
            >
              Heating ▾
            </button>
            {openDropdown === "heating" && (
              <div className="absolute left-0 mt-2 w-44 bg-white border rounded-lg shadow-lg py-2 z-50">
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Radiators</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Underfloor Heating</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Repairs</a>
              </div>
            )}
          </div>

          <a href="#" className="hover:text-blue-600">Unvented Cylinders</a>

          {/* Service Areas Dropdown */}
          <div className="relative">
            <button
              onClick={() => toggleDropdown("service")}
              className="hover:text-blue-600 flex items-center"
            >
              Service Areas ▾
            </button>
            {openDropdown === "service" && (
              <div className="absolute left-0 mt-2 w-48 bg-white border rounded-lg shadow-lg py-2 z-50">
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Crawley</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Gatwick</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-100">Horsham</a>
              </div>
            )}
          </div>

          <a href="#" className="hover:text-blue-600">Reviews</a>
          <a href="#" className="hover:text-blue-600">Contact Us</a>
        </nav>

        {/* Call & CTA - Desktop */}
        <div className="hidden md:flex items-center space-x-3 bg-white rounded-full shadow px-4 py-2">
          <span className="text-sm">
            Call Us <a href="tel:01293376265" className="text-blue-600 font-semibold">01293 376265</a>
          </span>
          <a
            href="/contact-us/"
            className="bg-red-500 text-white text-sm px-4 py-2 rounded-full hover:bg-red-600 transition"
          >
            Book Online
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-200"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg px-4 py-4 space-y-4">
          <a href="#" className="block hover:text-blue-600">About Us</a>
          <a href="#" className="block hover:text-blue-600">New Boilers</a>
          <a href="#" className="block hover:text-blue-600">Heating</a>
          <a href="#" className="block hover:text-blue-600">Unvented Cylinders</a>
          <a href="#" className="block hover:text-blue-600">Service Areas</a>
          <a href="#" className="block hover:text-blue-600">Reviews</a>
          <a href="#" className="block hover:text-blue-600">Contact Us</a>

          <div className="flex flex-col space-y-2 pt-4 border-t">
            <span className="text-sm">
              Call Us <a href="tel:01293376265" className="text-blue-600 font-semibold">01293 376265</a>
            </span>
            <a
              href="/contact-us/"
              className="bg-red-500 text-white text-center text-sm px-4 py-2 rounded-full hover:bg-red-600 transition"
            >
              Book Online
            </a>
          </div>
        </div>
      )}
    </header>
  );
}