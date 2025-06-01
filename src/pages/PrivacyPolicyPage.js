import React from 'react';
import Navigation from '../components/Navigation';
import FooterSection from '../components/LandingPageComponents/FooterSection';

const PrivacyPolicyPage = () => {
  return (
    <main className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <Navigation stay={true} />
      <div className="flex-grow px-4 pt-28 pb-12 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
        <p className="mb-4">At Foodoscope, we respect your privacy.</p>
        <h2 className="text-xl font-semibold mt-4">What We Collect:</h2>
        <ul className="list-disc list-inside mb-4">
          <li>Name, email, and contact details (for account registration)</li>
          <li>Usage data (API calls, access logs)</li>
        </ul>
        <h2 className="text-xl font-semibold mt-4">How We Use It:</h2>
        <ul className="list-disc list-inside mb-4">
          <li>To improve our services and user experience</li>
          <li>To communicate updates and respond to inquiries</li>
          <li>To comply with legal obligations</li>
        </ul>
        <h2 className="text-xl font-semibold mt-4">Data Sharing:</h2>
        <p className="mb-4">We do not sell your data. We may share data with trusted third-party processors under strict confidentiality.</p>
        <h2 className="text-xl font-semibold mt-4">Data Security:</h2>
        <p className="mb-4">All data is encrypted in transit and stored securely.</p>
        <h2 className="text-xl font-semibold mt-4">Your Rights:</h2>
        <p className="mb-4">You may request access, correction, or deletion of your personal data by emailing contact@foodoscope.com</p>
        <h2 className="text-xl font-semibold mt-4">Policy Updates:</h2>
        <p>This policy may be updated periodically. Continued use constitutes agreement. For questions or concerns, contact: contact@foodoscope.com</p>
      </div>
      <FooterSection />
    </main>
  );
};

export default PrivacyPolicyPage;
