import { useState } from "react";
import { 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaCalendarCheck,
  FaClock,
  FaShieldAlt,
  FaUser,
  FaPaperPlane,
  FaWhatsapp,
  FaVideo
} from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: <FaPhoneAlt className="text-2xl" />,
      title: "Call Us",
      description: "Speak directly with our team",
      details: "+1 (416) 555-1234",
      action: "Call Now",
      color: "bg-green-500",
      href: "tel:+14165551234"
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: "Email Us",
      description: "Send us a detailed message",
      details: "info@taxtales.ca",
      action: "Send Email",
      color: "bg-blue-500",
      href: "mailto:info@taxtales.ca"
    },
    {
      icon: <FaWhatsapp className="text-2xl" />,
      title: "WhatsApp",
      description: "Quick chat support",
      details: "+1 (416) 555-1234",
      action: "Message Us",
      color: "bg-green-400",
      href: "https://wa.me/14165551234"
    },
    {
      icon: <FaVideo className="text-2xl" />,
      title: "Video Call",
      description: "Virtual consultation",
      details: "Zoom/Google Meet",
      action: "Schedule Call",
      color: "bg-purple-500",
      href: "#contact-form"
    }
  ];

  const services = [
    "Personal Tax Filing",
    "GST/HST Returns",
    "Payroll Management",
    "Bookkeeping",
    "Financial Statements",
    "Business Advisory",
    "Other"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Get In <span className="text-yellow-400">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Ready to simplify your taxes and accounting? Let's start the conversation. 
            We're here to help your business thrive.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="tel:+14165551234"
              className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
            >
              <FaPhoneAlt />
              <span>Call Now: +1 (416) 555-1234</span>
            </a>
            <a 
              href="#contact-form"
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <FaEnvelope />
              <span>Send Message</span>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Multiple Ways to Connect</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the method that works best for you. We're flexible and ready to help.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className={`${method.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{method.title}</h3>
                <p className="text-gray-600 mb-3">{method.description}</p>
                <p className="text-gray-800 font-semibold mb-4">{method.details}</p>
                <div className="text-yellow-600 font-semibold flex items-center justify-center space-x-2">
                  <span>{method.action}</span>
                  <FaPaperPlane className="text-sm" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">
                  Let's Start Your <span className="text-yellow-500">Financial Success</span> Story
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Whether you're looking for tax consultation, bookkeeping assistance, or strategic business advice, 
                  our expert team is ready to provide personalized solutions that drive your success.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-6">
                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaMapMarkerAlt className="text-blue-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg mb-1">Our Location</h3>
                    <p className="text-gray-600">Toronto, Ontario, Canada</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Virtual meetings available • In-person by appointment
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaClock className="text-green-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg mb-1">Business Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Saturday: 10:00 AM - 2:00 PM</p>
                    <p className="text-sm text-gray-500 mt-1">Emergency support available</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-purple-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FaShieldAlt className="text-purple-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg mb-1">Why Choose Us</h3>
                    <p className="text-gray-600">✓ 24-48 hour response time</p>
                    <p className="text-gray-600">✓ Free initial consultation</p>
                    <p className="text-gray-600">✓ Secure & confidential</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form (frontend only) */}
            <div id="contact-form" className="bg-white rounded-3xl shadow-2xl p-8 lg:p-10">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-800 mb-3">Send Us a Message</h3>
                <p className="text-gray-600">Fill out the form below and we'll respond promptly</p>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                      <FaUser className="text-yellow-500 mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                      <FaEnvelope className="text-yellow-500 mr-2" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                      <FaPhoneAlt className="text-yellow-500 mr-2" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (416) 000-0000"
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                      <FaCalendarCheck className="text-yellow-500 mr-2" />
                      Service Needed
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select a service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>{service}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    How Can We Help You? *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Tell us about your tax or accounting needs..."
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-500 hover:bg-yellow-600 hover:scale-105 text-gray-900 font-bold py-4 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <FaPaperPlane />
                  <span>Send Message</span>
                </button>

                <p className="text-center text-gray-500 text-sm">
                  We respect your privacy and will never share your information
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Service Area</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Serving clients across Toronto and the Greater Toronto Area. Virtual services available Canada-wide.
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <iframe
              title="Toronto Service Area"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d184552.57289732234!2d-79.51814039999999!3d43.7181553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cb90d7c63ba5%3A0x323555502ab4c477!2sToronto%2C%20ON!5e0!3m2!1sen!2sca!4v1708663149462!5m2!1sen!2sca"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="filter grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
