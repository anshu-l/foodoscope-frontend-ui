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
    price: "Contact us",
    features: [
      "Pay-as-you-go tokens",
      "Limited usage per month",
      "Dedicated support via email and phone",
      "Not permitted for commercial redistribution or production use",
    ],
    buttonText: "Contact Us",
  },
  {
    title: "Enterprise Suite",
    subtitle: "For Businesses and Enterprises",
    price: "Contact us",
    features: [
      "Pay-as-you-go tokens with custom high volume plans",
      "Custom usage limits based on requirements",
      "Dedicated support via email, phone and video conference",
      "Custom feature development and onboarding assistance",
    ],
    buttonText: "Contact Us",
  },
];

const PricingPlansPage = () => {
  const navigate = useNavigate();
  const { getToken } = useAuth();
  const token = getToken();
  const isLoggedIn = !!token;

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);

  // Form state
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

  // Handle input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Basic email regex for validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validate required fields
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!emailRegex.test(formData.email)) newErrors.email = "Email is invalid";

    if (!formData.organizationName.trim()) newErrors.organizationName = "Organisation Name is required";

    if (!formData.query.trim()) newErrors.query = "Query is required";

    return newErrors;
  };

  // Handle form submit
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
      // Call the API
      await submitDeveloperContact(
        formData.name,
        formData.email,
        formData.organizationName,
        formData.contactNumber,
        formData.query
      );

      // Show success message
      setSubmitted(true);
      setIsSubmitting(false);
    } catch (error) {
      // Handle API error
      setIsSubmitting(false);
      if (error.response && error.response.data && error.response.data.message) {
        setApiError(error.response.data.message);
      } else {
        setApiError("Failed to submit your query. Please try again later.");
      }
    }
  };

  // Open modal handler for Contact Us button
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

  // Close modal handler
  const closeModal = () => {
    setModalOpen(false);
  };

  // Handle button click based on plan type and login status
  const handleButtonClick = (plan) => {
    if (plan.title === "Starter Plan") {
      if (!isLoggedIn) {
        navigate("/login");
      }
      // If logged in, do nothing (button is disabled/hidden)
    } else {
      // For Developer Plus and Enterprise Suite
      if (isLoggedIn) {
        openContactModal();
      } else {
        navigate("/login");
      }
    }
  };

  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 text-gray-800 dark:text-gray-100">
      <Navigation stay={true} />

      {/* Hero Section */}
      <section className="w-full pt-28 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto px-6"
        >
          <h1 className="text-5xl font-extrabold tracking-tight mb-4">
            Find the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-500">
              Right Plan
            </span>{" "}
            for You
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            From individuals to enterprises, we've got you covered.
          </p>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="px-6 py-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03, rotate: 0.5 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={`group flex flex-col rounded-2xl p-8 shadow-lg border bg-white dark:bg-gray-900 relative ${
              plan.highlight
                ? "border-green-500"
                : "border-gray-200 dark:border-gray-700"
            } hover:shadow-xl hover:border-teal-500`}
            style={{ transition: "transform 0s ease-out" }}
          >
            {plan.title === "Starter Plan" && isLoggedIn && (
              <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold py-1 px-2 rounded-full">
                Subscribed
              </div>
            )}
            <h2 className="text-2xl font-bold mb-1 text-center group-hover:text-teal-500 transition-colors duration-200">
              {plan.title}
            </h2>
            <p className="text-sm text-center text-gray-500 mb-4">
              {plan.subtitle}
            </p>
            <div className="text-center text-4xl font-extrabold text-green-500 group-hover:scale-110 transition-transform duration-150 mb-6">
              {plan.price}
            </div>
            <ul className="space-y-3 text-gray-700 dark:text-gray-300 mb-8">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-green-500 text-lg">✔</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            {/* Conditional button rendering */}
            {!(plan.title === "Starter Plan" && isLoggedIn) && (
              <motion.button
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleButtonClick(plan)}
                className={`mt-auto py-2 px-4 rounded-xl text-lg font-semibold transition-all duration-150 ${
                  plan.highlight
                    ? "bg-green-500 text-white hover:bg-green-600"
                    : "border border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
                }`}
              >
                {plan.buttonText}
              </motion.button>
            )}
          </motion.div>
        ))}
      </section>

      {/* Contact Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 w-full max-w-md p-4 relative shadow-lg shadow-gray-300/50 dark:shadow-black/50">
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 text-sm"
              aria-label="Close modal"
            >
              &#x2715;
            </button>

            {!submitted ? (
              <>
                <h1 className="text-xl font-bold mb-4 text-center text-gray-800 dark:text-white">
                  Contact Us
                </h1>

                {apiError && (
                  <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded dark:bg-red-900/20 dark:text-red-400 dark:border-red-800">
                    {apiError}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-4 text-sm">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block mb-1 text-gray-700 dark:text-gray-300">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full rounded-lg border ${errors.name ? "border-red-500" : "border-gray-300 dark:border-gray-700"} bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 px-3 py-2`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block mb-1 text-gray-700 dark:text-gray-300">
                      Email ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="example@email.com"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full rounded-lg border ${errors.email ? "border-red-500" : "border-gray-300 dark:border-gray-700"} bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 px-3 py-2`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Organisation */}
                  <div>
                    <label htmlFor="organizationName" className="block mb-1 text-gray-700 dark:text-gray-300">
                      Organisation Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Your Organisation"
                      id="organizationName"
                      name="organizationName"
                      value={formData.organizationName}
                      onChange={handleChange}
                      className={`w-full rounded-lg border ${errors.organizationName ? "border-red-500" : "border-gray-300 dark:border-gray-700"} bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 px-3 py-2`}
                    />
                    {errors.organizationName && <p className="text-red-500 text-xs mt-1">{errors.organizationName}</p>}
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label htmlFor="contactNumber" className="block mb-1 text-gray-700 dark:text-gray-300">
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
                      className={errors.contactNumber ? "border-red-500" : ""}
                    />
                    {errors.contactNumber && <p className="text-red-500 text-xs mt-1">{errors.contactNumber}</p>}
                  </div>

                  {/* Query */}
                  <div>
                    <label htmlFor="query" className="block mb-1 text-gray-700 dark:text-gray-300">
                      Your Query <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      placeholder="Type your query here..."
                      id="query"
                      name="query"
                      rows="3"
                      value={formData.query}
                      onChange={handleChange}
                      className={`w-full rounded-lg border ${errors.query ? "border-red-500" : "border-gray-300 dark:border-gray-700"} bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 px-3 py-2`}
                    ></textarea>
                    {errors.query && <p className="text-red-500 text-xs mt-1">{errors.query}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-2 px-4 text-center bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                      isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                    }`}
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
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  Thank You!
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Your query has been submitted successfully. Our team will contact you shortly.
                </p>
                <button
                  onClick={closeModal}
                  className="py-2 px-4 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <FooterSection />
    </main>
  );
};

export default PricingPlansPage;