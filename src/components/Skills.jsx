import React from 'react';
import { Code, Database, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: <Code className="text-blue-400" size={24} />,
      skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Redux Toolkit", "Tailwind CSS"]
    },
    {
      title: "Backend",
      icon: <Database className="text-green-400" size={24} />,
      skills: ["Node.js", "Express.js", "RESTful APIs", "JWT Authentication", "Socket.io"]
    },
    {
      title: "Database",
      icon: <Database className="text-purple-400" size={24} />,
      skills: ["MongoDB", "MySQL", "Database Design", "Query Optimization"]
    },
    {
      title: "Tools & Others",
      icon: <Wrench className="text-orange-400" size={24} />,
      skills: ["Git", "GitHub", "VS Code", "Postman", "Figma", "Agile Methodology"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">Technical Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="bg-gray-700/50 rounded-lg p-3 mr-3">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="space-y-3">
                {category.skills.map((skill, i) => (
                  <div key={i} className="flex items-center">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mr-3"></div>
                    <span className="text-gray-300">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;