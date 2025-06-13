import React from "react";
import Navigation from "../components/Navigation";
import FooterSection from "../components/LandingPageComponents/FooterSection";

const CancellationRefundPage = () => {
  return (
    <main className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <Navigation stay={true} />

      {/* Hero Section */}
      <div className="w-full bg-gray-50 dark:bg-gray-800 pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Cancellation &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500">
              Refund Policy
            </span>
          </h1>
          <div className="w-64 h-1 bg-gradient-to-r from-green-500 to-teal-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Our commitment to transparency in digital services
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-grow px-4 py-12 max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
            Cancellation & Refund Policy
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            At Foodoscope Technologies Private Limited, we strive to provide
            reliable and high-quality API services and data products. As we
            operate a digital, subscription-based model for API access and data
            tools, our cancellation and refund terms are as follows:
          </p>
          <ul className="list-disc pl-6 space-y-4 text-gray-700 dark:text-gray-300">
            <li>
              Subscriptions can be cancelled at any time prior to the next
              billing cycle.
            </li>
            <li>
              No refunds will be issued for any billing period that has already
              commenced or concluded.
            </li>
            <li>
              In case of erroneous charges or technical issues, please contact
              us at
              <a
                href="mailto:support@foodoscope.com"
                className="text-green-500 hover:underline ml-1"
              >
                support@foodoscope.com
              </a>
              within 7 days of the transaction. We will review the request on a
              case-by-case basis.
            </li>
            <li>
              Refunds, if approved, will be processed within 7–10 working days
              to the original mode of payment.
            </li>
          </ul>
          <p className="mt-6 text-gray-700 dark:text-gray-300">
            For any queries or concerns, please write to us at
            <a
              href="mailto:support@foodoscope.com"
              className="text-green-500 hover:underline ml-1"
            >
              support@foodoscope.com
            </a>
            .
          </p>
        </div>
      </div>

      <FooterSection />
    </main>
  );
};

export default CancellationRefundPage;

