
import Header from "@/components/Header";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      
      <main className="flex-grow">
        <section className="py-12 bg-gradient-to-b from-white to-slate-50">
          <div className="civic-container text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-civic-blue mb-4">
              About Civic Pulse
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Connecting citizens with public services for a better community
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="civic-container max-w-3xl">
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-semibold text-civic-blue mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-6">
                Civic Pulse is dedicated to improving public services by establishing a direct 
                feedback channel between citizens and government departments. We believe that 
                every voice matters and can contribute to creating more efficient, responsive, 
                and citizen-centered public services.
              </p>
              
              <h2 className="text-2xl font-semibold text-civic-blue mb-4">How It Works</h2>
              <p className="text-gray-600 mb-6">
                Our platform allows citizens to share their experiences with various public 
                departments such as Police, Municipal Corporation, Water Department, and more. 
                This feedback is analyzed using advanced sentiment analysis to help government 
                officials understand public perception and identify areas for improvement.
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-civic-blue-light/20 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3">For Citizens</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Share your experiences with public services</li>
                    <li>Help improve services for everyone</li>
                    <li>Easy-to-use interface that takes just minutes</li>
                    <li>No registration required to submit feedback</li>
                  </ul>
                </div>
                
                <div className="bg-civic-green-light/20 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3">For Departments</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>Gain valuable insights from citizen feedback</li>
                    <li>Access detailed analytics and sentiment analysis</li>
                    <li>Track performance trends over time</li>
                    <li>Make data-driven decisions for improvement</li>
                  </ul>
                </div>
              </div>
              
              <h2 className="text-2xl font-semibold text-civic-blue mb-4">Our Approach</h2>
              <p className="text-gray-600 mb-6">
                Civic Pulse uses advanced natural language processing to analyze feedback sentiment, 
                categorizing responses as positive, neutral, or negative. This data helps department 
                officials understand public perception, identify trends, and make informed decisions 
                to improve services.
              </p>
              
              <h2 className="text-2xl font-semibold text-civic-blue mb-4">Privacy & Security</h2>
              <p className="text-gray-600">
                We take your privacy seriously. All feedback can be submitted anonymously, and we 
                never share personal information with third parties. Our platform is built with 
                security in mind to protect all data while making it accessible to the appropriate 
                government officials who can act on your feedback.
              </p>
            </div>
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
            <div className="flex space-x-4">
              <a href="#" className="hover:text-civic-blue">Privacy Policy</a>
              <a href="#" className="hover:text-civic-blue">Terms of Service</a>
              <a href="#" className="hover:text-civic-blue">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
