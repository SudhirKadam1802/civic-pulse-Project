
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import FeedbackForm from "@/components/FeedbackForm";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, MessageSquare, Shield } from "lucide-react";

const Index = () => {
  const { isAuthenticated } = useAuth();
  const userType = localStorage.getItem("role") || "user";
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50">
          <div className="civic-container text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-civic-blue mb-6">
              Your Voice Matters
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              Civic Pulse connects citizens with government departments to improve public services through direct feedback and transparent communication.
            </p>
            {isAuthenticated ? (
              userType === "admin" ? (
                <Link to="/admin">
                  <Button size="lg" className="bg-civic-blue hover:bg-civic-blue/90">
                    Go to Admin Dashboard <ArrowRight className="ml-2" size={18} />
                  </Button>
                </Link>
              ) : (
                <></>
              )
            ) : (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/login">
                  <Button size="lg" className="bg-civic-blue hover:bg-civic-blue/90">
                    Login to Participate
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="lg" variant="outline">
                    Create an Account
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>


        {/* Feedback Form Section (shown only to authenticated users) */}
        {isAuthenticated && userType !== "admin" && (
          <section id="feedback-form" className="py-12">
            <div className="civic-container max-w-10xl">
              <h2 className="text-2xl font-bold text-center mb-6">Submit Your Feedback</h2>
              <FeedbackForm />
            </div>
          </section>
        )}


        {/* Feature Section */}
        <section className="py-12 bg-white">
          <div className="civic-container">
            <h2 className="text-3xl font-bold text-center mb-12">How Civic Pulse Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 bg-civic-blue-light/20 rounded-lg shadow-sm">
                <div className="bg-civic-blue rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="text-white h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Share Feedback</h3>
                <p className="text-gray-600">Submit your experiences, suggestions, or complaints about public services to the appropriate department.</p>
              </div>

              <div className="text-center p-6 bg-civic-green-light/20 rounded-lg shadow-sm">
                <div className="bg-civic-green rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                  <Shield className="text-white h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Track Progress</h3>
                <p className="text-gray-600">Follow the status of your complaints with a unique tracking ID and receive updates as they're addressed.</p>
              </div>

              <div className="text-center p-6 bg-civic-purple-light/20 rounded-lg shadow-sm">
                <div className="bg-civic-purple rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="text-white h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">See Results</h3>
                <p className="text-gray-600">Public insights from citizen feedback help improve services and create more responsive governance.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-slate-50">
          <div className="civic-container">
            <h2 className="text-3xl font-bold text-center mb-10">Benefits of Using Civic Pulse</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-civic-blue">For Citizens</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-civic-green mr-2 shrink-0 mt-0.5" />
                    <span>Direct line to government departments</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-civic-green mr-2 shrink-0 mt-0.5" />
                    <span>Transparent tracking of complaints</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-civic-green mr-2 shrink-0 mt-0.5" />
                    <span>Contribute to community improvement</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-civic-green mr-2 shrink-0 mt-0.5" />
                    <span>Simple and user-friendly platform</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-4 text-civic-blue">For Departments</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-civic-green mr-2 shrink-0 mt-0.5" />
                    <span>Collect structured citizen feedback</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-civic-green mr-2 shrink-0 mt-0.5" />
                    <span>Identify service improvement opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-civic-green mr-2 shrink-0 mt-0.5" />
                    <span>Data-driven decision making</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-civic-green mr-2 shrink-0 mt-0.5" />
                    <span>Build public trust through responsiveness</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>



        {/* CTA Section */}
        <section className="py-16 bg-civic-blue text-white">
          <div className="civic-container text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Make a Difference?</h2>
            <p className="text-xl max-w-2xl mx-auto mb-8">
              Join thousands of citizens helping to improve public services in their communities.
            </p>
            {!isAuthenticated && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button size="lg" variant="secondary">
                    Sign Up Now
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 text-white border-white">
                    Login
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </section>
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

export default Index;
