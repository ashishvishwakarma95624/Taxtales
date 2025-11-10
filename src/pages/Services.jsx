import { 
  FaCheckCircle, 
  FaClock, 
  FaShieldAlt, 
  FaChartLine, 
  FaUsers,
  FaFileInvoiceDollar,
  FaBalanceScale,
  FaCalculator,
  FaHandHoldingUsd,
  FaRocket,
  FaArrowRight,
  FaStar,
  FaPhoneAlt
} from "react-icons/fa";

export default function Services() {
  const services = [
    {
      title: "Personal Tax Filing",
      desc: "Simplify your individual tax filing with expert guidance to ensure accurate submissions, maximum deductions, and compliance with Canadian tax laws.",
      detailedDesc: "Our comprehensive personal tax service goes beyond basic filing. We analyze your entire financial picture to identify every possible deduction and credit you're entitled to. From employment income to investment returns, rental properties to self-employment earnings, we ensure you pay only what you owe while maximizing your refund.",
      img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
      features: [
        "Complete T1 Personal Tax Return preparation",
        "Investment income optimization strategies",
        "RRSP & TFSA contribution planning",
        "Tax credit maximization (medical, education, etc.)",
        "Capital gains and losses reporting",
        "Foreign income disclosure assistance"
      ],
      icon: <FaFileInvoiceDollar className="text-3xl text-blue-600" />,
      time: "30-60 minutes consultation",
      price: "Starting at $99"
    },
    {
      title: "GST/HST Returns",
      desc: "We handle your GST/HST calculations, submissions, and filing — making sure your business stays compliant and avoids costly penalties.",
      detailedDesc: "Navigating GST/HST requirements can be complex for growing businesses. Our experts manage your sales tax obligations from calculation to submission, ensuring accurate reporting and timely filings. We help you understand input tax credits, place of supply rules, and Quick Method eligibility to optimize your tax position.",
      img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80",
      features: [
        "GST/HST return preparation and filing",
        "Input tax credit optimization",
        "Quick Method eligibility assessment",
        "Multi-provincial tax compliance",
        "Filing deadline management",
        "CRA communication handling"
      ],
      icon: <FaCalculator className="text-3xl text-green-600" />,
      time: "Ongoing quarterly/annual service",
      price: "Starting at $149/filing"
    },
    {
      title: "Payroll Management",
      desc: "Let us manage your payroll, deductions, and employee tax slips so you can focus on growing your business — not crunching numbers.",
      detailedDesc: "Our full-service payroll solution handles everything from calculating wages and deductions to generating T4 slips and managing ROE submissions. We stay current with changing employment standards and tax regulations, ensuring your business remains compliant while your employees get paid accurately and on time.",
      img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
      features: [
        "Complete payroll processing",
        "Source deduction calculations",
        "T4/T4A slip preparation",
        "Record of Employment (ROE) management",
        "Workplace Safety & Insurance reporting",
        "Year-end reconciliation"
      ],
      icon: <FaUsers className="text-3xl text-purple-600" />,
      time: "Set up in 2-3 business days",
      price: "Starting at $45/month"
    },
    {
      title: "Complete Bookkeeping",
      desc: "We maintain accurate financial records, reconcile accounts, and track transactions to keep your business financially organized and stress-free.",
      detailedDesc: "Transform your financial chaos into clarity with our comprehensive bookkeeping services. We handle day-to-day transaction recording, bank reconciliations, accounts payable/receivable management, and provide you with clean, accurate financial records that give you real-time insight into your business performance.",
      img: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=800&q=80",
      features: [
        "Daily transaction recording and categorization",
        "Bank and credit card reconciliations",
        "Accounts payable and receivable management",
        "Monthly financial package preparation",
        "Chart of accounts optimization",
        "Software setup and training (QuickBooks, Xero)"
      ],
      icon: <FaBalanceScale className="text-3xl text-orange-600" />,
      time: "Weekly/Monthly packages available",
      price: "Starting at $199/month"
    },
    {
      title: "Financial Statements & Reporting",
      desc: "Receive detailed financial reports and insights that help you make smarter business decisions with full transparency and confidence.",
      detailedDesc: "Go beyond basic bookkeeping with our advanced financial reporting services. We prepare professional income statements, balance sheets, and cash flow statements that provide deep insights into your business health. Our analysis helps you identify trends, manage cash flow, and make data-driven decisions for growth.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      features: [
        "Income Statement preparation",
        "Balance Sheet generation",
        "Cash Flow Statement analysis",
        "Key performance indicator tracking",
        "Budget vs. actual comparisons",
        "Management discussion and analysis"
      ],
      icon: <FaChartLine className="text-3xl text-teal-600" />,
      time: "Monthly/Quarterly reporting",
      price: "Starting at $299/month"
    },
    {
      title: "Business Advisory & Tax Planning",
      desc: "Strategic guidance to optimize your tax position and grow your business with proactive planning and expert advice.",
      detailedDesc: "Move from reactive compliance to proactive strategy with our business advisory services. We help you structure your business for tax efficiency, plan for major transactions, and develop growth strategies backed by financial analysis. Our goal is to help you keep more of what you earn while building a stronger, more valuable business.",
      img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
      features: [
        "Corporate tax optimization strategies",
        "Business structure advisory",
        "Succession and estate planning",
        "Mergers and acquisitions support",
        "Growth and expansion planning",
        "Risk management assessment"
      ],
      icon: <FaRocket className="text-3xl text-red-600" />,
      time: "Strategic quarterly sessions",
      price: "Custom pricing based on needs"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Professional Services</h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Comprehensive tax, accounting, and business solutions designed to help you succeed
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
              <FaHandHoldingUsd />
              <span>Get Free Consultation</span>
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Comprehensive Financial Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From personal tax filing to strategic business advisory, we provide end-to-end financial services tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group">
                <div className="relative overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-xl shadow-lg p-3">
                    {service.icon}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-yellow-500 text-gray-900 font-bold px-3 py-1 rounded-lg text-sm">
                    {service.price}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.desc}</p>
                  
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center space-x-1">
                      <FaClock className="text-yellow-500" />
                      <span>{service.time}</span>
                    </div>
                  </div>

                  <div className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <FaCheckCircle className="text-green-500 text-sm flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                    {service.features.length > 3 && (
                      <div className="text-sm text-blue-600 font-semibold">
                        +{service.features.length - 3} more features
                      </div>
                    )}
                  </div>

                  <button className="w-full bg-gray-100 hover:bg-yellow-500 hover:text-gray-900 text-gray-700 font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 group-hover:scale-105">
                    <span>Learn More</span>
                    <FaArrowRight className="text-xs" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Services Section */}
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 0 ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Text Content */}
                <div className="lg:w-1/2">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-16 h-16 rounded-2xl flex items-center justify-center">
                      {service.icon}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-800">{service.title}</h2>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-2 text-gray-600">
                          <FaClock className="text-yellow-500" />
                          <span>{service.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <FaHandHoldingUsd className="text-green-500" />
                          <span className="font-semibold">{service.price}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <p className="text-gray-600 mb-8 leading-relaxed">
                    {service.detailedDesc}
                  </p>

                  <div className="grid md:grid-cols-2 gap-4 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <FaCheckCircle className="text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-8 py-3 rounded-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
                      <span>Get Started</span>
                      <FaArrowRight />
                    </button>
                    <button className="border-2 border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 font-semibold px-8 py-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2">
                      <FaStar className="text-yellow-400" />
                      <span>View Case Study</span>
                    </button>
                  </div>
                </div>

                {/* Image Content */}
                <div className="lg:w-1/2">
                  <div className="relative">
                    <img
                      src={service.img}
                      alt={service.title}
                      className="rounded-2xl shadow-2xl w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-gray-800 mb-1">{service.price.split(' ')[0]}</div>
                        <div className="text-sm text-gray-600">{service.price.split(' ').slice(1).join(' ')}</div>
                        <div className="w-12 h-1 bg-yellow-500 mx-auto mt-2 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>    
    </div>
  );
}