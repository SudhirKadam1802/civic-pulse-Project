import React, { useState } from "react";
import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, subject, message } = formData;

    const encodedMessage = encodeURIComponent(
      `New Contact Message:\n\n👤 Name: ${name}\n📧 Email: ${email}\n📌 Subject: ${subject}\n💬 Message:\n${message}`
    );

    // WhatsApp number with country code, no '+' or spaces
    const whatsappUrl = `https://wa.me/918805587756?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow py-12">
        <div className="civic-container max-w-4xl">
          <h1 className="text-3xl md:text-4xl font-bold text-civic-blue mb-8">Contact Us</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
              <div className="bg-civic-blue-light/20 p-4 rounded-full mb-4">
                <Mail className="h-6 w-6 text-civic-blue" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Email Us</h3>
              <p className="text-gray-600 mb-4">Our support team is here to help</p>
              <a href="mailto:support@civicpulse.org" className="text-civic-blue hover:underline">
                support@civicpulse.org
              </a>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
              <div className="bg-civic-green-light/20 p-4 rounded-full mb-4">
                <Phone className="h-6 w-6 text-civic-green" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">Monday to Friday, 9am - 5pm</p>
              <a href="tel:+1-555-123-4567" className="text-civic-blue hover:underline">
                +1 (555) 123-4567
              </a>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
              <div className="bg-civic-purple-light/20 p-4 rounded-full mb-4">
                <MapPin className="h-6 w-6 text-civic-purple" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
              <p className="text-gray-600 mb-4">City Hall, Main Street</p>
              <address className="not-italic text-civic-blue">
                123 Government Plaza
                <br />
                Civic Center, CA 90210
              </address>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-md"
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-md"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="How can we help you?"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-md"
                  placeholder="Please describe your question or concern..."
                  required
                ></textarea>
              </div>

              <Button type="submit" className="bg-civic-blue hover:bg-civic-blue/90 w-full md:w-auto">
                Send Message
              </Button>
            </form>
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
              <Link to="/privacy" className="hover:text-civic-blue">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-civic-blue">
                Terms of Service
              </Link>
              <Link to="/contact" className="hover:text-civic-blue">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;