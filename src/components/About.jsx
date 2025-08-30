import React from 'react';
import { Code, Users, Award, Sparkles, GraduationCap, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="relative py-32 bg-gradient-to-br from-gray-900 via-purple-900/20 to-blue-900/20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 mb-6">
            <Sparkles className="text-blue-400 animate-pulse" size={20} />
            <span className="text-blue-300 font-medium">Get To Know Me</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main Content Card */}
          <div className="bg-gradient-to-br from-gray-800/60 via-gray-800/40 to-gray-900/60 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/10 mb-12 hover:shadow-purple-500/10 transition-all duration-700 hover:transform hover:scale-[1.02]">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              {/* Text Content */}
              <div className="lg:col-span-2 space-y-6">
                <div className="relative">
                  <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                  <p className="text-gray-200 text-lg leading-relaxed pl-8">
                    I'm a passionate <span className="text-blue-400 font-semibold">Full Stack Developer</span> with over 6 months of hands-on experience in the MERN stack. Currently pursuing my Bachelor's in Computer Engineering at PVG College of Engineering and Technology, I've maintained an impressive CGPA while gaining real-world experience through internships.
                  </p>
                </div>
                
                <div className="relative">
                  <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-500 to-green-500 rounded-full"></div>
                  <p className="text-gray-200 text-lg leading-relaxed pl-8">
                    As the <span className="text-purple-400 font-semibold">General Secretary of ACES</span> (Association of Computer Engineering Students), I lead a community of 300+ students, organizing technical events and fostering a collaborative learning environment. I'm passionate about creating scalable solutions and optimizing performance in web applications.
                  </p>
                </div>
              </div>

              {/* Stats Card */}
              <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="text-center space-y-4">
                  <div className="flex justify-center">
                    <GraduationCap className="text-blue-400" size={40} />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">9+ CGPA</div>
                    <div className="text-sm text-gray-400">Academic Excellence</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-400 mb-1">6+ Months</div>
                    <div className="text-sm text-gray-400">MERN Experience</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-400 mb-1">300+ Students</div>
                    <div className="text-sm text-gray-400">Community Leadership</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Full Stack Development */}
            <div className="group relative bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent backdrop-blur-xl rounded-2xl p-8 border border-blue-500/20 hover:border-blue-400/40 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/30 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Code className="text-blue-300" size={36} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
                  Full Stack Development
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  MERN Stack specialist with focus on scalable solutions and modern development practices
                </p>
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  {['MongoDB', 'Express', 'React', 'Node.js'].map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full border border-blue-500/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Leadership */}
            <div className="group relative bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-transparent backdrop-blur-xl rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/40 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/30 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="text-purple-300" size={36} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">
                  Leadership Excellence
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  Leading 300+ students as General Secretary, organizing events and building communities
                </p>
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  {['Team Management', 'Event Planning', 'Community Building'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Academic Excellence */}
            <div className="group relative bg-gradient-to-br from-green-500/10 via-green-500/5 to-transparent backdrop-blur-xl rounded-2xl p-8 border border-green-500/20 hover:border-green-400/40 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-green-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 text-center">
                <div className="bg-gradient-to-br from-green-500/20 to-green-600/30 rounded-2xl w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Award className="text-green-300" size={36} />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-green-300 transition-colors">
                  Academic Excellence
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                  Consistent high academic performance with 9+ CGPA while balancing practical experience
                </p>
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  {['9+ CGPA', 'Computer Eng.', 'Research'].map((achievement) => (
                    <span key={achievement} className="px-3 py-1 bg-green-500/20 text-green-300 text-xs rounded-full border border-green-500/30">
                      {achievement}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/20 rounded-full px-8 py-4 hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 hover:scale-105 cursor-pointer">
              <Target className="text-blue-400" size={20} />
              <span className="text-white font-medium">Let's Build Something Amazing Together</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;