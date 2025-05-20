import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function PricingSection({ content }) {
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
    organisation: "",
    contactNumber: "",
    query: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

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
    if (!formData.organisation.trim()) newErrors.organisation = "Organisation Name is required";
    if (!formData.query.trim()) newErrors.query = "Query is required"; // ✅ Add this line
    return newErrors;
  };


  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});

    // Simulate email sending success
    // TODO: replace with real email sending logic
    setSubmitted(true);
  };

  // Open modal handler for Contact Us button
  const openContactModal = () => {
    setFormData({
      name: "",
      email: "",
      organisation: "",
      contactNumber: "",
      query: "",
    });
    setErrors({});
    setSubmitted(false);
    setModalOpen(true);
  };

  // Close modal handler
  const closeModal = () => {
    setModalOpen(false);
  };

  return (
    <section
      id="pricing"
      className="py-8 bg-gradient-to-l from-white via-orange-50 to-orange-200 dark:bg-gradient-to-l dark:from-gray-900 dark:via-gray-900 dark:to-blue-900 pl-0 xl:pl-10"
    >
      <div className="container px-6 pt-8 py-16 mx-auto">
        <div className="xl:items-center xl:-mx-8 xl:flex">
          {/* Heading Section */}
          <div className="flex flex-col items-center xl:w-1/5 xl:items-start xl:mx-8">
            <h1 className="text-3xl font-semibold text-gray-800 capitalize dark:text-white text-center lg:text-4xl">
              {content.pricing.heading}
            </h1>
            <div className="mt-6 text-gray-500 dark:text-gray-300 text-center md:text-start">
              {content.pricing.subheadings.map((subheading) => (
                <p key={subheading} className="mt-2">
                  {subheading}
                </p>
              ))}
            </div>
          </div>

          {/* Pricing Cards */}
          <div className="flex-1 xl:mx-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {content.pricing.plans.map((plan) => {
                const titleClass = `text-lg lg:text-xl font-bold text-transparent bg-clip-text ${plan.titleGradientColors.length === 1
                    ? plan.titleGradientColors[0]
                    : `bg-gradient-to-r ${plan.titleGradientColors.join(" ")}`
                  }`;

                return (
                  <div
                    key={plan.title}
                    className="transition ease-in-out duration-300 transform hover:scale-105 hover:shadow-lg bg-white dark:bg-gray-900 dark:shadow-black/50 mx-auto border rounded-lg p-4 relative"
                  >
                    {plan.title === "Starter Plan" && isLoggedIn && (
                      <div className="absolute -top-3 -right-3 bg-green-500 text-white text-xs font-bold py-1 px-2 rounded-full">
                        Subscribed
                      </div>
                    )}
                    <div className="flex flex-col h-full">
                      <h2 className={titleClass}>{plan.title}</h2>
                      <p className="mt-1 text-orange-700 dark:text-blue-300 opacity-75">
                        {plan.subtext}
                      </p>

                      <div className="mt-4 text-gray-500 dark:text-gray-300">
                        {/* <p className="mb-2">{plan.description}</p> */}
                        <ul className="list-disc pl-4 space-y-1">
                          {plan.features.map((feature, idx) => (
                            <li key={idx}>{feature}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Pricing Display */}
                      {/* {plan.price && (
                        <h3 className="mt-4 text-xl font-bold text-gray-700 sm:text-2xl dark:text-gray-300">
                          ${plan.price.toFixed(2)}{" "}
                          <span className="text-sm font-medium">per token</span>
                        </h3>
                      )} */}
                      {/* {plan.price_monthly && plan.price_annual && (
                        <h3 className="mt-4 text-xl font-bold text-gray-700 sm:text-2xl dark:text-gray-300">
                          ${plan.price_annual}{" "}
                          <span className="text-sm font-medium">per year</span>
                          <div className="text-sm font-medium opacity-50">
                            or ${plan.price_monthly} per month
                          </div>
                        </h3>
                      )} */}

                      {/* CTA */}
                      <div className="mt-auto">
                        {plan.title === "Starter Plan" ? (
                          isLoggedIn ? (
                            <></>
                          ) : (
                            <button
                              onClick={() => navigate("/login")}
                              className="mt-3 w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
                            >
                              Start Free Trial
                            </button>
                          )
                        ) : (
                          <button
                            onClick={openContactModal}
                            className="mt-3 w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200"
                          >
                            Contact Us
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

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
                      className={`block w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 border ${errors.name
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-200 dark:border-gray-700 focus:border-blue-400"
                        } focus:outline-none focus:ring focus:ring-opacity-40`}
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
                      className={`block w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 border ${errors.email
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-200 dark:border-gray-700 focus:border-blue-400"
                        } focus:outline-none focus:ring focus:ring-opacity-40`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Organisation */}
                  <div>
                    <label htmlFor="organisation" className="block mb-1 text-gray-700 dark:text-gray-300">
                      Organisation Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="organisation"
                      placeholder="Your Organisation Name"
                      name="organisation"
                      value={formData.organisation}
                      onChange={handleChange}
                      className={`block w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 border ${errors.organisation
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-200 dark:border-gray-700 focus:border-blue-400"
                        } focus:outline-none focus:ring focus:ring-opacity-40`}
                    />
                    {errors.organisation && (
                      <p className="text-red-500 text-xs mt-1">{errors.organisation}</p>
                    )}
                  </div>

                  {/* Contact Number */}
                  <div>
                    <label htmlFor="contactNumber" className="block mb-1 text-gray-700 dark:text-gray-300">
                      Contact Number
                    </label>
                    <input
                      type="tel"
                      placeholder="Your Contact Number"
                      id="contactNumber"
                      name="contactNumber"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      className="block w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 focus:border-blue-400 focus:ring focus:ring-blue-400 focus:ring-opacity-40 focus:outline-none"
                    />
                  </div>

                  {/* Query */}
                  <div>
                    <label htmlFor="query" className="block mb-1 text-gray-700 dark:text-gray-300">
                      Query <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="query"
                      placeholder="Write your query here"
                      name="query"
                      value={formData.query}
                      onChange={handleChange}
                      rows="3"
                      required
                      className={`block w-full px-3 py-2 rounded-md bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500 border ${errors.query
                          ? "border-red-500 focus:ring-red-500"
                          : "border-gray-200 dark:border-gray-700 focus:border-blue-400"
                        } focus:ring focus:ring-opacity-40 focus:outline-none resize-none`}
                    />
                    {errors.query && (
                      <p className="text-red-500 text-xs mt-1">{errors.query}</p>
                    )}
                  </div>

<div className="text-center">
  <button
    type="submit"
    className="inline-block px-6 py-2 text-base font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition duration-200 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50"
  >
    Submit
  </button>
</div>




                </form>
              </>
            ) : (
              <div className="text-center p-6">
                <h3 className="text-base font-semibold mb-3 text-gray-800 dark:text-white">
                  Thank you for reaching out to us.
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                  Our team will soon get in touch with you.
                </p>
                <button
                  onClick={closeModal}
                  className="px-4 py-2 bg-blue-500 text-white text-sm rounded-md hover:bg-blue-400 transition duration-200"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}


    </section>
  );
}
