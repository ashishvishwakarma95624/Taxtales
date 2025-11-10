import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-gray-300 py-12">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-8">
          
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">TT</span>
              </div>
              <h2 className="text-2xl font-bold text-white">TaxTales</h2>
            </div>
            <p className="text-sm mb-4 leading-relaxed">
              Empowering small businesses in Toronto with modern digital tools for 
              accounting, payroll, and operations management.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-yellow-400"></span>
            </h3>
            <ul className="space-y-3">
              {[
                { path: "/", label: "Home" },
                { path: "/about", label: "About" },
                { path: "/services", label: "Services" },
                { path: "/blog", label: "Blog" },
                { path: "/contact", label: "Contact" }
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="hover:text-yellow-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 relative inline-block">
              Our Services
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-yellow-400"></span>
            </h3>
            <ul className="space-y-3">
              {[
                "Accounting",
                "Tax Preparation",
                "Payroll Services",
                "Business Consulting",
                "Financial Planning"
              ].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-yellow-400 transition-colors duration-300 flex items-center group">
                    <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6 relative inline-block">
              Stay Updated
              <span className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-yellow-400"></span>
            </h3>
            
            {/* Contact Info */}
            <div className="mb-6 space-y-3">
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-map-marker-alt text-white text-xs"></i>
                </div>
                <span className="text-sm group-hover:text-yellow-400 transition-colors">Toronto, Ontario, Canada</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-phone text-white text-xs"></i>
                </div>
                <span className="text-sm group-hover:text-yellow-400 transition-colors">+1 (647) 555-1234</span>
              </div>
              <div className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-envelope text-white text-xs"></i>
                </div>
                <span className="text-sm group-hover:text-yellow-400 transition-colors">info@taxtales.ca</span>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <p className="text-sm mb-3">Subscribe to our newsletter</p>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 text-sm bg-gray-600 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-4 py-2 rounded-r-lg text-sm font-semibold transition-colors">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Social Media Section */}
        <div className="border-t border-gray-700 pt-8 mb-6">
          <div className="flex flex-col items-center">
            <h4 className="text-white font-semibold mb-4">Follow Us On</h4>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                { icon: "fab fa-facebook-f", color: "hover:bg-blue-600", label: "Facebook" },
                { icon: "fab fa-twitter", color: "hover:bg-blue-400", label: "Twitter" },
                { icon: "fab fa-linkedin-in", color: "hover:bg-blue-700", label: "LinkedIn" },
                { icon: "fab fa-instagram", color: "hover:bg-pink-600", label: "Instagram" },
                { icon: "fab fa-youtube", color: "hover:bg-red-600", label: "YouTube" },
                { icon: "fab fa-tiktok", color: "hover:bg-black", label: "TikTok" },
                { icon: "fab fa-whatsapp", color: "hover:bg-green-500", label: "WhatsApp" },
                { icon: "fab fa-telegram", color: "hover:bg-blue-500", label: "Telegram" }
              ].map((social) => (
                <a 
                  key={social.label}
                  href="#" 
                  className={`w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${social.color}`}
                  aria-label={social.label}
                >
                  <i className={`${social.icon} text-white`}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm">
              © {new Date().getFullYear()} TaxTales Inc. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-yellow-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-yellow-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-yellow-400 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}