import { FaPhoneAlt ,FaCalendarAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
export default function TopFooter() {
  return (
       <section className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-yellow-400">
              Ready to Simplify Your Taxes?
            </h3>
            <p className="text-xl mb-8 text-blue-100 leading-relaxed">
              Join hundreds of satisfied clients who trust us with their financial success. 
              Let our team make your business accounting simple, secure, and stress-free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+14165551234"
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold px-8 py-4 rounded-lg shadow-2xl flex items-center justify-center space-x-3 transition-all duration-300 hover:scale-105"
              >
                <FaPhoneAlt /> 
                <span className="text-lg">Call Now: +1 (416) 555-1234</span>
              </a>
              <Link to="/contact" onClick={() => setIsOpen(false)}>
              <button className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-gray-900 font-bold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2">
                <FaCalendarAlt />
                <span>Schedule Consultation</span>
              </button>
              </Link>
            </div>
            <p className="mt-6 text-blue-200">
              ⚡ Free initial consultation • 💰 No hidden fees • 🛡️ 100% confidential
            </p>
          </div>
        </div>
      </section>
  )
}