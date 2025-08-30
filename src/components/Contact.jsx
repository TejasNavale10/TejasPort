import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">Get In Touch</h2>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gray-300 text-lg">
              I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology. 
              Feel free to reach out!
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <a href="mailto:nikchavan954@gmail.com" className="group">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <div className="bg-blue-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/30 transition-colors duration-300">
                  <Mail className="text-blue-400" size={28} />
                </div>
                <h3 className="text-white font-semibold mb-2">Email</h3>
                <p className="text-gray-400">nikchavan954@gmail.com</p>
              </div>
            </a>
            <a href="tel:+917757047262" className="group">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <div className="bg-green-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500/30 transition-colors duration-300">
                  <Phone className="text-green-400" size={28} />
                </div>
                <h3 className="text-white font-semibold mb-2">Phone</h3>
                <p className="text-gray-400">+91 7757047262</p>
              </div>
            </a>
            <div className="group">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 text-center shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
                <div className="bg-purple-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-500/30 transition-colors duration-300">
                  <MapPin className="text-purple-400" size={28} />
                </div>
                <h3 className="text-white font-semibold mb-2">Location</h3>
                <p className="text-gray-400">Pune, Maharashtra, India</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-12">
            <div className="flex justify-center space-x-6">
              <a 
                href="https://linkedin.com/in/nikhil-chavan–795798256" 
                className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full transition-colors duration-300 transform hover:scale-110"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="https://github.com/nikhilchavan2004" 
                className="bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-full transition-colors duration-300 transform hover:scale-110"
              >
                <Github size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;