import React from 'react';
import Navigation from '../components/Navigation';
import FooterSection from '../components/LandingPageComponents/FooterSection';

const AboutPage = () => {
  return (
    <main className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <Navigation stay={true} />
      <div className="flex-grow px-4 pt-28 pb-12 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="mb-4">Welcome to Foodoscope!</p>
        <p className="mb-4">Foodoscope Technologies Pvt. Ltd. is a pioneering deep-tech startup at the intersection of food, data, and AI. Founded by researchers and technologists, we are building the missing data infrastructure for the food-tech and health-tech ecosystem.</p>
        <p className="mb-4">Our platform offers structured food datasets and APIs that power personalization, research, and innovation in the domains of nutrition, sustainability, and culinary intelligence. Whether you're developing an app, conducting public health studies, or creating intelligent kitchen systems — Foodoscope delivers the tools to make food computable.</p>
        <p className="mb-4">
          <strong>Registered Office:</strong><br/>
          Foodoscope Technologies Pvt. Ltd.,<br/>
          1A,2,3,6,7A, 2nd Floor, Indure House,<br/>
          Savitri Cinema Complex, Greater Kailash 2, New Delhi 110048<br/>
          CIN: U62099DL2025PTC448083<br/>
          {/* GSTIN: [Insert once available] */}
        </p>
      </div>
      <FooterSection />
    </main>
  );
};

export default AboutPage;