import React from 'react';
import Navigation from '../components/Navigation';
import FooterSection from '../components/LandingPageComponents/FooterSection';

const TermsAndConditionsPage = () => {
  return (
    <main className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <Navigation stay={true} />
      
      {/* Hero Section */}
      <div className="w-full bg-gray-50 dark:bg-gray-800 pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Terms & <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500">Conditions</span>
          </h1>
          <div className="w-72 h-1 bg-gradient-to-r from-green-500 to-teal-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Guidelines for using Foodoscope services
          </p>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="flex-grow px-4 py-12 max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-8 pb-6 border-b border-gray-200 dark:border-gray-700">
            <p className="text-lg font-medium text-gray-700 dark:text-gray-300">
              Welcome to Foodoscope! By accessing or using our APIs, data, or services, you agree to the following terms:
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 text-green-500 font-bold text-lg">
                  1
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Use of Service</h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  You must be legally capable of entering into binding contracts. You agree not to misuse or reverse engineer our APIs or services.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 text-green-500 font-bold text-lg">
                  2
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Intellectual Property</h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  All content, data models, and algorithms remain the property of Foodoscope. Unauthorized use or redistribution is prohibited.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 text-green-500 font-bold text-lg">
                  3
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Payments & Refunds</h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  Our services are offered via subscription tiers. Payment must be completed before access. We do not offer refunds except in case of accidental double-billing or system failures.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 text-green-500 font-bold text-lg">
                  4
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Termination</h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  We may suspend access for breach of terms or unlawful use.
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900 text-green-500 font-bold text-lg">
                  5
                </div>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">Limitation of Liability</h3>
                <p className="mt-2 text-gray-700 dark:text-gray-300">
                  Foodoscope is not liable for any indirect losses or misuse of information.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mt-10 p-6 bg-gray-50 dark:bg-gray-700 rounded-lg border-l-4 border-green-500">
            <div className="flex items-center mb-4">
              <svg className="w-6 h-6 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-lg font-bold text-gray-800 dark:text-white">Important Notice</span>
            </div>
            <p className="text-gray-700 dark:text-gray-300">
              Please read our full policies before subscribing. We reserve the right to modify these terms at any time.
            </p>
          </div>
        </div>
      </div>
      <FooterSection />
    </main>
  );
};

export default TermsAndConditionsPage;
