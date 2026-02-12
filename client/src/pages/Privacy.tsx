
import React from "react";
import Header from "@/components/Header";
import { Link } from "react-router-dom";

const Privacy = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="civic-container max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8">Privacy Policy</h1>
          
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
              <p className="mb-4">
                Welcome to Civic Pulse's Privacy Policy. This policy explains how we collect, use, disclose, 
                and safeguard your information when you use our service.
              </p>
              <p>
                We respect your privacy and are committed to protecting personally identifiable information 
                you may provide us through our website. We have adopted this privacy policy to explain what 
                information may be collected, how we use this information, and under what circumstances we may 
                disclose the information to third parties.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
              <p className="mb-4">
                We collect several types of information from and about users of our platform, including:
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Personal information such as your name, email address, and contact details</li>
                <li>Information about your feedback submissions</li>
                <li>Information about your usage of our platform</li>
                <li>Device and browser information</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">How We Use Your Information</h2>
              <p className="mb-4">
                The information we collect is used to:
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Process and manage your feedback submissions</li>
                <li>Communicate with you about your feedback</li>
                <li>Improve our platform and services</li>
                <li>Analyze usage patterns and trends</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p>
                If you have questions or concerns about this Privacy Policy, please contact us at{" "}
                <Link to="/contact" className="text-civic-blue hover:underline">
                  our contact page
                </Link>.
              </p>
            </section>
          </div>
          
          <div className="mt-8 text-center">
            <Link to="/" className="text-civic-blue hover:underline">
              Return to Home
            </Link>
          </div>
        </div>
      </main>
      
      <footer className="bg-gray-900 text-white py-8">
        <div className="civic-container">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold">Civic Pulse</h2>
              <p className="text-gray-400">© {new Date().getFullYear()} Civic Pulse. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/privacy" className="hover:text-civic-blue">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-civic-blue">Terms of Service</Link>
              <Link to="/contact" className="hover:text-civic-blue">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Privacy;
