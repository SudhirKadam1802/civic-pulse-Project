
import React from "react";
import Header from "@/components/Header";
import { Link } from "react-router-dom";

const Terms = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="civic-container max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8">Terms of Service</h1>
          
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Agreement to Terms</h2>
              <p className="mb-4">
                These Terms of Service govern your use of Civic Pulse, accessible at our website and mobile applications.
                By accessing or using our service, you agree to be bound by these Terms.
              </p>
              <p>
                If you disagree with any part of the terms, you may not access the service.
              </p>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Use License</h2>
              <p className="mb-4">
                Permission is granted to temporarily use Civic Pulse for personal, non-commercial purposes only.
                This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose</li>
                <li>Attempt to decompile or reverse engineer any software contained on Civic Pulse</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </section>
            
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">User Conduct</h2>
              <p className="mb-4">
                As a user of Civic Pulse, you agree not to:
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Use the service in any way that violates any applicable laws or regulations</li>
                <li>Engage in any conduct that restricts or inhibits anyone's use of the service</li>
                <li>Submit false or misleading information</li>
                <li>Upload or transmit viruses or other harmful computer code</li>
                <li>Harvest or collect email addresses or other contact information of other users</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p>
                If you have questions regarding these Terms of Service, please contact us at{" "}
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

export default Terms;
