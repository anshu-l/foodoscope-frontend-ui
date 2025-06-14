import React from "react";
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
            From individuals to enterprises, we’ve got you covered.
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
            className={`group flex flex-col rounded-2xl p-8 shadow-lg border bg-white dark:bg-gray-900 ${
              plan.highlight
                ? "border-green-500"
                : "border-gray-200 dark:border-gray-700"
            } hover:shadow-xl hover:border-teal-500`}
            style={{ transition: "transform 0s ease-out" }}
          >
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
            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.95 }}
              className={`mt-auto py-2 px-4 rounded-xl text-lg font-semibold transition-all duration-150 ${
                plan.highlight
                  ? "bg-green-500 text-white hover:bg-green-600"
                  : "border border-green-500 text-green-500 hover:bg-green-500 hover:text-white"
              }`}
            >
              {plan.buttonText}
            </motion.button>
          </motion.div>
        ))}
      </section>

      <FooterSection />
    </main>
  );
};

export default PricingPlansPage;
