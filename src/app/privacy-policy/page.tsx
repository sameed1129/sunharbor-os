'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-xl shadow-card p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Privacy Policy</h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 mb-4">
                <strong>Last updated:</strong> January 21, 2026
              </p>
              
              <p className="text-gray-700 mb-6">
                Welcome to SunHarbor's Privacy Policy. Your privacy is important to us. This policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our solar calculator and related services.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Information We Collect</h2>
              <p className="text-gray-700 mb-4">
                We collect information you provide directly to us, such as when you use our solar calculator, register for an account, or contact us for support. This may include:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                <li>Name and contact information</li>
                <li>Email address and phone number</li>
                <li>Location and property information for solar calculations</li>
                <li>Electrical consumption data and appliance information</li>
                <li>Any other information you choose to provide</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">How We Use Your Information</h2>
              <p className="text-gray-700 mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                <li>Provide and improve our solar calculation services</li>
                <li>Communicate with you about your inquiries</li>
                <li>Send you relevant solar energy information and updates</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Data Security</h2>
              <p className="text-gray-700 mb-6">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, so we cannot guarantee absolute security.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Data Retention</h2>
              <p className="text-gray-700 mb-6">
                We retain your personal information for as long as necessary to provide our services and comply with our legal obligations. If you wish to delete your information, please contact us using the information provided below.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Third-Party Services</h2>
              <p className="text-gray-700 mb-6">
                We may use third-party services such as Google Analytics, Google AdSense, and other tools to analyze website traffic and provide advertising. These services may collect information about your use of our website and other websites, which may be used to provide targeted advertising based on your browsing history.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Your Rights</h2>
              <p className="text-gray-700 mb-4">
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <ul className="list-disc pl-6 mb-6 text-gray-700 space-y-2">
                <li>Access to your personal information</li>
                <li>Correction of inaccurate information</li>
                <li>Deletion of your personal information</li>
                <li>Restriction of processing</li>
                <li>Data portability</li>
                <li>Withdrawal of consent</li>
              </ul>

              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Changes to This Policy</h2>
              <p className="text-gray-700 mb-6">
                We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date. You are advised to review this privacy policy periodically for any changes.
              </p>

              <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">Contact Us</h2>
              <p className="text-gray-700">
                If you have questions about this privacy policy, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700">Email: info@thesunharbor.com</p>
                <p className="text-gray-700">Phone: +92-335-3903791</p>
                <p className="text-gray-700">Address: Pakistan</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PrivacyPolicyPage;