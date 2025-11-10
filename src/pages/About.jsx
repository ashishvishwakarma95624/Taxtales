import { FaCheckCircle, FaUsers, FaChartLine, FaHandshake } from "react-icons/fa";

export default function About() {
  return (
    <section className="bg-gray-50 py-12">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">

        {/* Page Header */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800">
            About <span className="text-yellow-500">TaxTales</span>
          </h1>
          <p className="text-lg text-gray-600 mt-3">
            Empowering small businesses in Toronto with reliable, affordable, and stress-free tax & accounting services.
          </p>
        </div>

        {/* Who We Are */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
          <div className="md:w-1/2">
            <img
              src="https://img.freepik.com/free-photo/group-people-working-accounting_23-2148825176.jpg"
              alt="About TaxTales"
              className="rounded-2xl shadow-lg w-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Who We Are</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              At <span className="font-semibold text-yellow-600">TaxTales</span>, we are more than accountants — we’re your trusted financial partners. 
              With over 9 years of professional experience, we’ve helped small business owners, freelancers, 
              and entrepreneurs across Toronto manage their finances efficiently and confidently.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mt-4">
              Our goal is to make tax season and bookkeeping less stressful by offering transparent, 
              affordable, and accurate services tailored to your needs.
            </p>
          </div>
        </div>

        {/* Mission Section */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-10 mb-16">
          <div className="md:w-1/2">
            <img
              src="https://img.freepik.com/free-photo/businessman-analyzing-financial-graphs_1098-3152.jpg"
              alt="Mission"
              className="rounded-2xl shadow-lg w-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              We aim to simplify the complex world of taxes and accounting for small businesses, 
              ensuring compliance, efficiency, and peace of mind. 
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mt-3">
              Our approach combines modern technology with personalized service — helping clients 
              save time, minimize errors, and focus on what truly matters: growing their business.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-white p-10 rounded-2xl shadow-md mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <FaUsers className="text-yellow-500 text-5xl mx-auto mb-3" />
              <h3 className="text-xl font-semibold mb-2">Client-Centered</h3>
              <p className="text-gray-600">
                We prioritize our clients’ needs and goals, delivering services that build trust and long-term success.
              </p>
            </div>
            <div className="text-center">
              <FaChartLine className="text-yellow-500 text-5xl mx-auto mb-3" />
              <h3 className="text-xl font-semibold mb-2">Accuracy & Transparency</h3>
              <p className="text-gray-600">
                Every report and return is handled with integrity, accuracy, and full transparency.
              </p>
            </div>
            <div className="text-center">
              <FaHandshake className="text-yellow-500 text-5xl mx-auto mb-3" />
              <h3 className="text-xl font-semibold mb-2">Long-Term Partnership</h3>
              <p className="text-gray-600">
                We aim to be more than service providers — we’re lifelong financial partners for your growing business.
              </p>
            </div>
          </div>
        </div>

        {/* Experience Section */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-20">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Experience</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              With <span className="font-semibold text-yellow-600">9 years of hands-on experience</span>, 
              our professionals specialize in tax filing, payroll management, and small business accounting. 
              We’ve helped hundreds of clients in Toronto streamline their financial operations with confidence.
            </p>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> CRA-compliant tax preparation</li>
              <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> Transparent pricing structure</li>
              <li className="flex items-center"><FaCheckCircle className="text-green-500 mr-2" /> Personalized accounting solutions</li>
            </ul>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://img.freepik.com/free-photo/business-team-analyzing-data_1098-17665.jpg"
              alt="Experience"
              className="rounded-2xl shadow-lg w-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
