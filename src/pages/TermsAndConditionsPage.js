import React from 'react';
import Navigation from '../components/Navigation';
import FooterSection from '../components/LandingPageComponents/FooterSection';

const TermsAndConditionsPage = () => {
  return (
    <main className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <Navigation stay={true} />
      <div className="flex-grow px-4 pt-28 pb-12 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">Terms & Conditions</h1>
        <p className="mb-4">Welcome to Foodoscope! By accessing or using our APIs, data, or services, you agree to the following terms:</p>
        <ol className="list-decimal list-inside space-y-2">
          <li><strong>Use of Service:</strong> You must be legally capable of entering into binding contracts. You agree not to misuse or reverse engineer our APIs or services.</li>
          <li><strong>Intellectual Property:</strong> All content, data models, and algorithms remain the property of Foodoscope. Unauthorized use or redistribution is prohibited.</li>
          <li><strong>Payments & Refunds:</strong> Our services are offered via subscription tiers. Payment must be completed before access. We do not offer refunds except in case of accidental double-billing or system failures.</li>
          <li><strong>Termination:</strong> We may suspend access for breach of terms or unlawful use.</li>
          <li><strong>Limitation of Liability:</strong> Foodoscope is not liable for any indirect losses or misuse of information.</li>
        </ol>
        <p className="mt-4">Please read our full policies before subscribing. We reserve the right to modify these terms at any time.</p>
      </div>
      <FooterSection />
    </main>
  );
};

export default TermsAndConditionsPage;
