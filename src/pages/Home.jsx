import { useState, useEffect } from "react";
import { 
  FaPhoneAlt, 
  FaCheckCircle, 
  FaStar, 
  FaChartLine, 
  FaShieldAlt, 
  FaClock,
  FaUsers,
  FaAward,
  FaHandHoldingUsd,
  FaCalculator,
  FaFileInvoiceDollar,
  FaBalanceScale,
  FaRocket,
  FaArrowRight,
  FaPlay,
  FaCalendarAlt,
  FaChartBar
} from "react-icons/fa";

export default function Home() {
  // --- Slider ---
  const slides = [
    {
      title: "Expert Tax & Accounting Services",
      subtitle: "Affordable • Reliable • Experienced",
      description: "Professional tax solutions tailored for small businesses and individuals in Toronto",
      image: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d1?auto=format&fit=crop&w=1600&q=8",
      buttonText: "Get Started Today"
    },
    {
      title: "Small Business Management Solutions",
      subtitle: "Payroll, Bookkeeping & Financial Reports",
      description: "Comprehensive financial management to help your business thrive and grow",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1600&q=80",
      buttonText: "Explore Services"
    },
    {
      title: "Stress-Free Tax Filing",
      subtitle: "Personalized Help for Toronto Residents",
      description: "Maximize your returns with our expert tax preparation and planning services",
      image: "https://images.unsplash.com/photo-1581093588401-22c77e0a6f4c?auto=format&fit=crop&w=1600&q=80",
      buttonText: "File Your Taxes"
    },
  ];

  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // --- FAQ Data ---
  const faqs = [
    {
      question: "Do you have a physical office?",
      answer: "We currently operate online but can arrange in-person meetings in Toronto upon request.",
    },
    {
      question: "What services do you offer?",
      answer: "We provide tax filing, GST/HST returns, payroll management, bookkeeping, and financial reporting for individuals and small businesses.",
    },
    {
      question: "How can I book an appointment?",
      answer: "Simply click the 'Book Appointment' button or call us directly at +1 (416) 555-1234.",
    },
    {
      question: "Are your prices affordable?",
      answer: "Yes, we provide transparent and competitive pricing tailored for small businesses and individuals.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  // --- Stats Data ---
 

  // --- Features Data ---
  const features = [
    {
      icon: <FaShieldAlt className="text-3xl text-blue-600" />,
      title: "Secure & Confidential",
      description: "Your financial data is protected with bank-level security encryption"
    },
    {
      icon: <FaChartLine className="text-3xl text-green-600" />,
      title: "Growth Focused",
      description: "Strategies designed to help your business grow and succeed"
    },
    {
      icon: <FaHandHoldingUsd className="text-3xl text-yellow-600" />,
      title: "Cost Effective",
      description: "Affordable pricing without compromising on quality"
    },
    {
      icon: <FaClock className="text-3xl text-purple-600" />,
      title: "Time Saving",
      description: "Efficient processes that save you valuable time"
    }
  ];

  // --- Process Steps ---
  const processSteps = [
    {
      step: "01",
      title: "Consultation",
      description: "Free initial consultation to understand your needs",
      icon: <FaPhoneAlt className="text-xl" />
    },
    {
      step: "02",
      title: "Planning",
      description: "Customized strategy and service plan",
      icon: <FaCalculator className="text-xl" />
    },
    {
      step: "03",
      title: "Execution",
      description: "Professional service delivery",
      icon: <FaFileInvoiceDollar className="text-xl" />
    },
    {
      step: "04",
      title: "Support",
      description: "Ongoing support and guidance",
      icon: <FaChartBar className="text-xl" />
    }
  ];

  return (
    <div className="bg-gray-50">
      {/* ===== Hero Slider ===== */}
      <section className="relative h-[90vh] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 flex items-center">
              <div className="container mx-auto px-6">
                <div className="max-w-2xl">
                  <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl text-yellow-400 mb-4 font-semibold">
                    {slide.subtitle}
                  </p>
                  <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                    {slide.description}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href="tel:+14165551234"
                      className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold px-8 py-4 rounded-lg shadow-2xl flex items-center justify-center space-x-3 transition-all duration-300 hover:scale-105"
                    >
                      <FaPhoneAlt /> 
                      <span className="text-lg">Book Appointment: +1 (416) 555-1234</span>
                    </a>
                    <button className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2">
                      <FaPlay />
                      <span>Watch Demo</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Slider Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === current ? "bg-yellow-500 w-8" : "bg-white/50"
              }`}
              onClick={() => setCurrent(index)}
            />
          ))}
        </div>
      </section>

 

      {/* ===== Why Choose Us ===== */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Why Choose TaxTales?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine expertise with cutting-edge technology to deliver exceptional financial services
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Our Services ===== */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive financial solutions designed for small businesses and individuals
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Personal Tax Services */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-3xl shadow-xl p-10 hover:shadow-2xl transition-all duration-500">
              <div className="flex items-center mb-6">
                <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                  <FaUsers className="text-white text-xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800">
                  Personal Tax & Compliance
                </h3>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  "Personal Tax Filing & Planning",
                  "GST/HST Returns & Rebates",
                  "Tax Optimization Strategies",
                  "Investment Income Reporting",
                  "RRSP & TFSA Guidance",
                  "Tax Debt Solutions"
                ].map((service, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <FaCheckCircle className="text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-lg">{service}</span>
                  </li>
                ))}
              </ul>
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 flex items-center space-x-2">
                <span>Learn More</span>
                <FaArrowRight />
              </button>
            </div>

            {/* Business Services */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl shadow-xl p-10 hover:shadow-2xl transition-all duration-500">
              <div className="flex items-center mb-6">
                <div className="bg-green-600 w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                  <FaRocket className="text-white text-xl" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800">
                  Small Business Management
                </h3>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  "Payroll Management & Processing",
                  "Complete Bookkeeping Services",
                  "Financial Statement Preparation",
                  "Business Registration & Setup",
                  "Quarterly & Annual Filings",
                  "Business Tax Optimization"
                ].map((service, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <FaCheckCircle className="text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-lg">{service}</span>
                  </li>
                ))}
              </ul>
              <button className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 flex items-center space-x-2">
                <span>Learn More</span>
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Our Process ===== */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Simple, transparent process to get your finances in order
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="bg-gradient-to-br from-yellow-500 to-orange-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10">
                  <span className="text-white font-bold text-2xl">{step.step}</span>
                </div>
                <div className="bg-gray-800 rounded-2xl p-8 pt-16 -mt-10 hover:bg-gray-750 transition-all duration-300">
                  <div className="bg-gray-700 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-300">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Reviews ===== */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {[
              {
                name: "Sarah L.",
                role: "Small Business Owner",
                text: "TaxTales made filing my taxes simple and stress-free. Highly professional and friendly!",
                rating: 5,
                image: "👩‍💼"
              },
              {
                name: "Mark R.",
                role: "Restaurant Owner",
                text: "They helped me manage payroll and bookkeeping for my café — excellent service and always available!",
                rating: 5,
                image: "👨‍🍳"
              },
              {
                name: "Jennifer P.",
                role: "Freelancer",
                text: "Affordable and reliable. Gurinder guided me through every step with care and expertise.",
                rating: 5,
                image: "👩‍🎨"
              },
              {
                name: "David K.",
                role: "Startup Founder",
                text: "The business setup service saved me countless hours. Professional and efficient!",
                rating: 5,
                image: "👨‍💻"
              },
              {
                name: "Maria S.",
                role: "Real Estate Agent",
                text: "Outstanding tax planning advice that saved me thousands. Worth every penny!",
                rating: 5,
                image: "👩‍💼"
              },
              {
                name: "James T.",
                role: "Contractor",
                text: "Finally found an accountant who understands construction business needs. Highly recommend!",
                rating: 5,
                image: "👷‍♂️"
              }
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{review.image}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{review.name}</h4>
                    <p className="text-gray-600 text-sm">{review.role}</p>
                  </div>
                </div>
                <div className="flex justify-start mb-4 text-yellow-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-4 leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Get answers to common questions about our services
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <button
                  className="w-full text-left px-8 py-6 bg-gray-50 hover:bg-gray-100 flex justify-between items-center transition-colors duration-300"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="font-semibold text-gray-800 text-lg">{faq.question}</span>
                  <span className="text-2xl text-gray-500">{openIndex === index ? "−" : "+"}</span>
                </button>
                {openIndex === index && (
                  <div className="px-8 py-6 text-gray-700 bg-white text-lg leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}