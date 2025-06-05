import React from 'react';
import Navigation from '../components/Navigation';
import FooterSection from '../components/LandingPageComponents/FooterSection';

const AboutPage = () => {
  return (
    <main className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <Navigation stay={true} />
      
      {/* Hero Section */}
      <div className="w-full bg-gray-50 dark:bg-gray-800 pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500">Foodoscope</span>
          </h1>
          <div className="w-72 h-1 bg-gradient-to-r from-green-500 to-teal-500 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Pioneering the intersection of food, data, and artificial intelligence
          </p>
        </div>
      </div>
      
      {/* Content Section */}
      <div className="flex-grow px-4 py-12 max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Our Mission</h2>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Foodoscope Technologies Pvt. Ltd. is a pioneering deep-tech startup at the intersection of food, data, and AI. 
            Founded by researchers and technologists, we are building the missing data infrastructure for the food-tech 
            and health-tech ecosystem.
          </p>
          <p className="mb-6 text-gray-600 dark:text-gray-300">
            Our platform offers structured food datasets and APIs that power personalization, research, and innovation 
            in the domains of nutrition, sustainability, and culinary intelligence. Whether you're developing an app, 
            conducting public health studies, or creating intelligent kitchen systems — Foodoscope delivers the tools 
            to make food computable.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">Company Information</h2>
          <div className="p-4 border-l-4 border-green-500 bg-gray-50 dark:bg-gray-700 rounded">
            <p className="text-gray-700 dark:text-gray-300">
              <strong className="block text-lg mb-2">Registered Office:</strong>
              Foodoscope Technologies Pvt. Ltd.,<br/>
              1A,2,3,6,7A, 2nd Floor, Indure House,<br/>
              Savitri Cinema Complex, Greater Kailash 2, New Delhi 110048<br/>
              <span className="inline-block mt-2 font-semibold">CIN: U62099DL2025PTC448083</span>
              {/* GSTIN: [Insert once available] */}
            </p>
          </div>
        </div>
      </div>

      <FooterSection />
    </main>
  );
};

export default AboutPage;