

const Footer = () => {
  return (
    <footer
      className="relative text-white"
      style={{
        backgroundImage:
          "url('https://www.countyboilersltd.co.uk/wp-content/uploads/2025/04/Footer_bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold">
            <span className="text-white">County</span>{" "}
            <span className="text-red-500">boilers</span>
          </h2>
          <p className="mt-3 text-sm text-gray-300">
            Boiler repair and installation you can count on. Keeping your home
            and business warm and efficient.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-red-500 transition">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-red-500 transition">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-red-400">Home</a></li>
            <li><a href="#" className="hover:text-red-400">About</a></li>
            <li><a href="#" className="hover:text-red-400">Reviews</a></li>
            <li><a href="#" className="hover:text-red-400">Contact Us</a></li>
            <li><a href="#" className="hover:text-red-400">Price Promise</a></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Services</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-red-400">New Boilers</a></li>
            <li><a href="#" className="hover:text-red-400">Heating</a></li>
            <li>
              <a href="#" className="hover:text-red-400 text-red-400 font-semibold">
                Unvented Cylinders
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-lg mb-3">Contact Info</h3>
          <ul className="space-y-3 text-sm">
            <li>📍 60 Rother Crescent, Crawley, West Sussex, RH11 8DB</li>
            <li>📞 01293 376265</li>
            <li>📧 info@countyboilersltd.co.uk</li>
          </ul>
          <button className="mt-4 bg-red-500 hover:bg-red-600 px-5 py-2 rounded transition text-sm">
            MAKE A PAYMENT
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/20 text-center md:text-left px-6 md:px-16 py-4 text-sm text-gray-400 flex flex-col md:flex-row justify-between">
        <p>© 2025 County Boilers Ltd. All rights reserved. | Powered By We Build Trades 2025</p>
        <div className="space-x-4 mt-2 md:mt-0">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms & Conditions</a>
          <a href="#" className="hover:text-white">Sitemap</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;