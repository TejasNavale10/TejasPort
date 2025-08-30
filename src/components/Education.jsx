import React from 'react';
import { Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white mb-16">Education & Achievements</h2>
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Bachelor of Engineering in Computer Engineering</h3>
                <p className="text-blue-400 font-semibold">PVG College of Engineering and Technology (PVGCOET)</p>
                <p className="text-gray-400">Pune, Maharashtra</p>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <p className="text-purple-400 font-semibold">2022 – 2026</p>
                <p className="text-green-400">CGPA: FE: 9.36, SE: 9.27, T.E.: 8.64</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Higher Secondary Certificate (HSC)</h3>
                <p className="text-blue-400 font-semibold">Agasti Arts, Commerce and Dr. Dadasaheb Rupawate Science College</p>
                <p className="text-gray-400">Akole, A.nagar</p>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <p className="text-purple-400 font-semibold">2022</p>
                <p className="text-green-400">Percentage: 86.50%</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">Leadership & Achievements</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <Award className="text-yellow-400 mr-3 mt-1" size={20} />
                <div>
                  <h4 className="text-white font-semibold mb-1">General Secretary, ACES PVGCOET</h4>
                  <p className="text-gray-300">Leading 300+ computer engineering students, organizing technical events</p>
                </div>
              </div>
              <div className="flex items-start">
                <Award className="text-yellow-400 mr-3 mt-1" size={20} />
                <div>
                  <h4 className="text-white font-semibold mb-1">Hackathon Participation</h4>
                  <p className="text-gray-300">Smart India Hackathon participant and Newton's School 24-Hour Hackathon (Feb 2025)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;