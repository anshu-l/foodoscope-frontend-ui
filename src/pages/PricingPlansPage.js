import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { submitDeveloperContact } from "../api/profileService";
import PhoneNumberInput from "../components/profile/common/PhoneNumberInput";
import Navigation from "../components/Navigation";
import FooterSection from "../components/LandingPageComponents/FooterSection";
import { motion } from "framer-motion";

const plans = [
  {
    title: "Starter Plan",
    subtitle: "Trial For Everyone",
    price: "$0",
    features: [
      "200 complimentary tokens",
      "Rate Limiting : 25 req/min",
      "Limited usage per month",
      "Basic support",
      "Not intended for commercial use",
    ],
    buttonText: "Start Free Trial",
    highlight: true,
  },
  {
    title: "Developer Plus",
    subtitle: "For Researchers and Developers",
    price: "₹XXXX",
    priceSubtext: "per month",
    features: [
      "Pay-as-you-go tokens",
      "Limited usage per month",
      "Rate Limiting : 50 req/min",
      "Analytics and usage insights upto 2 weeks",
      "Dedicated support via email and phone",
      "Not permitted for commercial redistribution or production use",
    ],
    bestFor: "Developers and researchers who wants to use the API for personal use",
    buttonText: "Subscribe Now",
  },
  {
    title: "Enterprise Suite", 
    subtitle: "For Businesses and Enterprises",
    price: "₹XXXX",
    priceSubtext: "per month",
    features: [
      "Pay-as-you-go tokens with custom high volume plans",
      "No Rate Limiting",
      "Analytics and usage insights upto 4 weeks",
      "Custom usage limits based on requirements",
      "Dedicated support via email, phone and video conference",
      "Custom feature development and onboarding assistance",
    ],
    bestFor: "Large business and enterprises",
    buttonText: "Contact Us",
  },
];

const PricingPlansPage = () => {
	const navigate = useNavigate();
	const { getToken } = useAuth();
	const token = getToken();
	const isLoggedIn = !!token;

	const [modalOpen, setModalOpen] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		organizationName: "",
		contactNumber: "",
		query: "",
	});
	const [errors, setErrors] = useState({});
	const [submitted, setSubmitted] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [apiError, setApiError] = useState("");

	const handleChange = (e) => {
		setFormData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	const validate = () => {
		const newErrors = {};
		if (!formData.name.trim()) newErrors.name = "Name is required";
		if (!formData.email.trim()) newErrors.email = "Email is required";
		else if (!emailRegex.test(formData.email)) newErrors.email = "Email is invalid";
		if (!formData.organizationName.trim()) newErrors.organizationName = "Organisation Name is required";
		if (!formData.query.trim()) newErrors.query = "Query is required";
		return newErrors;
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const validationErrors = validate();
		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			return;
		}

		setErrors({});
		setApiError("");
		setIsSubmitting(true);

		try {
			await submitDeveloperContact(
				formData.name,
				formData.email,
				formData.organizationName,
				formData.contactNumber,
				formData.query
			);
			setSubmitted(true);
			setIsSubmitting(false);
		} catch (error) {
			setIsSubmitting(false);
			if (error.response && error.response.data && error.response.data.message) {
				setApiError(error.response.data.message);
			} else {
				setApiError("Failed to submit your query. Please try again later.");
			}
		}
	};

	const openContactModal = () => {
		setFormData({
			name: "",
			email: "",
			organizationName: "",
			contactNumber: "",
			query: "",
		});
		setErrors({});
		setSubmitted(false);
		setApiError("");
		setModalOpen(true);
	};

	const closeModal = () => {
		setModalOpen(false);
	};

	const handleButtonClick = (plan) => {
		if (plan.title === "Starter Plan") {
			if (!isLoggedIn) {
				navigate("/login");
			}
		} else {
			if (isLoggedIn) {
				openContactModal();
			} else {
				navigate("/login");
			}
		}
	};

	return (
    <main className="min-h-screen flex flex-col bg-gray-900 text-white relative overflow-hidden">
      {/* Background decorative plus signs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 text-green-400 text-2xl opacity-30">+</div>
        <div className="absolute top-40 right-20 text-green-400 text-2xl opacity-30">+</div>
        <div className="absolute bottom-40 left-20 text-green-400 text-2xl opacity-30">+</div>
        <div className="absolute bottom-20 right-10 text-green-400 text-2xl opacity-30">+</div>
        <div className="absolute top-60 left-1/3 text-green-400 text-2xl opacity-20">+</div>
        <div className="absolute bottom-60 right-1/3 text-green-400 text-2xl opacity-20">+</div>
      </div>

      <Navigation stay={true} />

      {/* Hero Section with image-matching theme */}
      <section className="w-full pt-28 pb-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto px-6"
        >
          <h1 
            className="text-5xl font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            <span style={{ color: '#BDE958' }}>
              Subscription Plans
            </span>
          </h1>
          <p 
            className="text-lg max-w-3xl mx-auto opacity-90"
            style={{ 
              fontFamily: "'DM Sans', sans-serif",
              color: '#fff'
            }}
          >
            Discover the perfect plan for your API needs. Whether it's for exploration, flexibility, or unlimited access, the available plans cover it all.
          </p>
        </motion.div>
      </section>

      {/* Pricing Cards matching image design */}
      <section className="px-6 py-12 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="group flex flex-col rounded-3xl p-8 shadow-lg transform transition-all duration-300 relative"
            style={{ 
              backgroundColor: plan.title === "Developer Plus" ? '#BDE958' : '#ffffff',
              color: plan.title === "Developer Plus" ? '#0f2b20' : '#0f2b20',
              border: plan.title === "Developer Plus" ? '2px solid #0f2b20' : '1px solid #0f2b20'
            }}
          >
            <div className="text-center mb-6">
              <h3
                className="text-2xl font-semibold mb-2"
                style={{ 
                  fontFamily: "'DM Sans', sans-serif",
                  color: '#0f2b20'
                }}
              >
                {plan.title}
              </h3>
              <p 
                className="text-sm mb-4"
                style={{ 
                  color: '#0f2b20',
                  opacity: 0.7
                }}
              >
                {plan.subtitle}
              </p>

              {/* Best For section moved to front and made more prominent */}
              {plan.bestFor && (
                <div className="mb-4 p-3 rounded-lg" >
                  <p className="text-base font-semibold" style={{ color: '#0f2b20' }}>
                    <strong>Best For:</strong> <span style={{ color: '#006B54', fontWeight: 'bold', fontSize: '16px' }}>{plan.bestFor}</span>
                  </p>
                </div>
              )}

              <div 
                className="text-4xl font-bold mb-1"
                style={{ color: '#0f2b20' }}
              >
                {plan.price}
              </div>
              {plan.priceSubtext && (
                <p 
                  className="text-sm"
                  style={{ 
                    color: '#0f2b20',
                    opacity: 0.7
                  }}
                >
                  {plan.priceSubtext}
                </p>
              )}
            </div>
            <ul className="space-y-3 mb-8 text-[#0f2b20]">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-[#00C389] mr-2">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {!(plan.title === "Starter Plan" && isLoggedIn) && (
              <button
                onClick={() => handleButtonClick(plan)}
                className="mx-auto block px-8 py-3 rounded-lg font-semibold shadow hover:opacity-95 transition duration-200"
                style={{ 
                  fontFamily: "'DM Sans', sans-serif", 
                  minWidth: '160px',
                  backgroundColor: plan.title === "Starter Plan" ? '#00C389' : 'transparent',
                  color: plan.title === "Starter Plan" ? '#fff' : '#00C389',
                  border: plan.title === "Starter Plan" ? 'none' : '2px solid #00C389'
                }}
              >
                {plan.buttonText}
              </button>
            )}
          </motion.div>
        ))}
      </section>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl shadow-xl w-full max-w-md p-6 relative"
            style={{ 
              backgroundColor: '#232323', 
              border: '2px solid #00C389',
              color: '#fff'
            }}
          >
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-white hover:text-[#D9FF5B] text-lg"
              aria-label="Close modal"
            >
              &#x2715;
            </button>

            {!submitted ? (
              <>
                <h1 
                  className="text-2xl font-bold mb-4 text-center"
                  style={{ 
                    color: '#D9FF5B',
                    fontFamily: "'JetBrains Mono', 'Fira Mono', 'Menlo', 'monospace'"
                  }}
                >
                  Contact Us
                </h1>

                {apiError && (
                  <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded dark:bg-red-900/20 dark:text-red-400 dark:border-red-800">
                    {apiError}
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4 text-base"
                >
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block mb-1 font-medium"
                      style={{ 
                        color: '#fff',
                        fontFamily: "'JetBrains Mono', 'Fira Mono', 'Menlo', 'monospace'"
                      }}
                    >
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-xl px-3 py-2 focus:outline-none focus:ring-2"
                      style={{
                        border: errors.name ? "2px solid #ef4444" : "2px solid #00C389",
                        backgroundColor: '#1D1D1D',
                        color: '#fff',
                        fontFamily: "'JetBrains Mono', 'Fira Mono', 'Menlo', 'monospace'"
                      }}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block mb-1 font-medium text-gray-700 dark:text-gray-200"
                    >
                      Email ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="example@email.com"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full rounded-xl border ${
                        errors.email ? "border-red-500" : "border-green-400"
                      } bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400 px-3 py-2`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Organisation */}
                  <div>
                    <label
                      htmlFor="organizationName"
                      className="block mb-1 font-medium text-gray-700 dark:text-gray-200"
                    >
                      Organisation Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your Organisation"
                      id="organizationName"
                      name="organizationName"
                      value={formData.organizationName}
                      onChange={handleChange}
                      className={`w-full rounded-xl border ${
                        errors.organizationName
                          ? "border-red-500"
                          : "border-green-400"
                      } bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400 px-3 py-2`}
                    />
                    {errors.organizationName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.organizationName}
                      </p>
                    )}
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label
                      htmlFor="contactNumber"
                      className="block mb-1 font-medium text-gray-700 dark:text-gray-200"
                    >
                      Contact Number
                    </label>
                    <PhoneNumberInput
                      value={formData.contactNumber}
                      onChange={(value) =>
                        setFormData((prev) => ({
                          ...prev,
                          contactNumber: value || "",
                        }))
                      }
                      defaultCountry="IN"
                      placeholder="Your mobile number"
                      className={`w-full rounded-xl border ${
                        errors.contactNumber
                          ? "border-red-500"
                          : "border-green-400"
                      } bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400 px-3 py-2`}
                    />
                    {errors.contactNumber && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.contactNumber}
                      </p>
                    )}
                  </div>

                  {/* Query */}
                  <div>
                    <label
                      htmlFor="query"
                      className="block mb-1 font-medium text-gray-700 dark:text-gray-200"
                    >
                      Your Query <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      placeholder="Type your query here..."
                      id="query"
                      name="query"
                      rows="3"
                      value={formData.query}
                      onChange={handleChange}
                      className={`w-full rounded-xl border ${
                        errors.query ? "border-red-500" : "border-green-400"
                      } bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-400 px-3 py-2`}
                    ></textarea>
                    {errors.query && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.query}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-3 px-4 text-center rounded-full text-lg font-semibold transition-all duration-150 focus:outline-none focus:ring-2 ${
                      isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                    style={{
                      backgroundColor: '#00C389',
                      color: '#232323',
                      fontFamily: "'JetBrains Mono', 'Fira Mono', 'Menlo', 'monospace'"
                    }}
                    onMouseEnter={(e) => !isSubmitting && (e.target.style.backgroundColor = '#02a06e')}
                    onMouseLeave={(e) => !isSubmitting && (e.target.style.backgroundColor = '#00C389')}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </form>
              </>
            ) : (
              <div className="py-8 text-center">
                <div className="bg-green-100 dark:bg-green-900/20 p-3 rounded-full mb-4 inline-block">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-green-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 
                  className="text-lg font-medium mb-2"
                  style={{ 
                    color: '#D9FF5B',
                    fontFamily: "'JetBrains Mono', 'Fira Mono', 'Menlo', 'monospace'"
                  }}
                >
                  Thank You!
                </h3>
                <p 
                  className="mb-6"
                  style={{ 
                    color: '#fff',
                    opacity: 0.8,
                    fontFamily: "'JetBrains Mono', 'Fira Mono', 'Menlo', 'monospace'"
                  }}
                >
                  Your query has been submitted successfully. Our team will
                  contact you shortly.
                </p>
                <button
                  onClick={closeModal}
                  className="py-3 px-6 font-semibold rounded-full focus:outline-none focus:ring-2 transition-all duration-150"
                  style={{
                    backgroundColor: '#00C389',
                    color: '#232323',
                    fontFamily: "'JetBrains Mono', 'Fira Mono', 'Menlo', 'monospace'"
                  }}
                  onMouseEnter={(e) => (e.target.style.backgroundColor = '#02a06e')}
                  onMouseLeave={(e) => (e.target.style.backgroundColor = '#00C389')}
                >
                  Close
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}

      <FooterSection />
    </main>
  );
};

export default PricingPlansPage;