import React from 'react';
import { Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Full Stack Developer Intern",
      company: "Daostreet",
      location: "Remote, California USA",
      duration: "July 2025 – Present",
      achievements: [
        "Developed 'GreenTrace' agricultural platform using React.js, Node.js, Express.js, MongoDB serving 100+ farmers",
        "Built RESTful APIs and JWT authentication system with 95% mobile compatibility using responsive design",
        "Implemented real-time messaging with Socket.io and supply chain management for farmer-merchant connections",
        "Collaborated with cross-functional agile teams for 3-month MVP delivery using Git version control"
      ]
    },
    {
      title: "Full Stack Developer Intern",
      company: "Pace-Nexus Pvt. Ltd.",
      location: "Remote, Pune India",
      duration: "December 2024 – February 2025",
      achievements: [
        "Built responsive web applications using JavaScript (ES6+), React.js, Node.js with 40% performance improvement",
        "Implemented front-end and back-end features with test-driven development maintaining 95% code coverage",
        "Participated in code reviews, technical documentation, and collaborated using agile methodology"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">Professional Experience</h2>
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="mb-12 last:mb-0">
              <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl transform hover:scale-105 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                    <p className="text-blue-400 font-semibold text-lg">{exp.company}</p>
                    <p className="text-gray-400">{exp.location}</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <div className="flex items-center text-purple-400">
                      <Calendar size={16} className="mr-2" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>
                </div>
                <ul className="space-y-3">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="text-gray-300 flex items-start">
                      <span className="text-blue-400 mr-3 mt-2">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;