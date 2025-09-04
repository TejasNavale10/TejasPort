import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown, Mail, Phone, Github, Linkedin, ExternalLink, Code, Database, Palette, Server, Award, Users, Calendar, MapPin, Terminal, Zap, Star, ArrowRight, Globe, Cpu } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const heroRef = useRef(null);

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting
          }));
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  // Handle scroll for active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'experience', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    frontend: [
      { name: 'React.js', level: 92, icon: '⚛️' },
      { name: 'Next.js', level: 88, icon: '🔼' },
      { name: 'React Native', level: 85, icon: '📱' },
      { name: 'JavaScript (ES6+)', level: 90, icon: '🟨' },
      { name: 'HTML/CSS', level: 95, icon: '🎨' },
      { name: 'Tailwind CSS', level: 90, icon: '💨' },
      { name: 'jQuery', level: 80, icon: '📜' }
    ],
    backend: [
      { name: 'Node.js', level: 88, icon: '🟢' },
      { name: 'Express.js', level: 90, icon: '🚀' },
      { name: 'FastAPI', level: 85, icon: '⚡' },
      { name: 'Django', level: 82, icon: '🐍' },
      { name: 'RESTful APIs', level: 92, icon: '🔌' }
    ],
    database: [
      { name: 'MongoDB', level: 88, icon: '🍃' },
      { name: 'MySQL', level: 85, icon: '🐬' },
      { name: 'PostgreSQL', level: 80, icon: '🐘' },
      { name: 'Firebase', level: 85, icon: '🔥' }
    ],
    tools: [
      { name: 'Git/GitHub', level: 92, icon: '📁' },
      { name: 'VS Code', level: 95, icon: '💻' },
      { name: 'Postman', level: 88, icon: '📮' },
      { name: 'Docker', level: 80, icon: '🐳' },
      { name: 'GraphQL', level: 75, icon: '📊' }
    ]
  };

  const projects = [
    {
      title: 'AI-Powered Study Assistant',
      tech: ['Django', 'Python', 'NLP', 'PostgreSQL', 'Docker', 'Machine Learning'],
      period: 'Dec 2024 – Feb 2025',
      description: 'NLP-based web application generating personalized quiz questions from lecture notes',
      features: [
        'Serving 200+ students with personalized learning experience',
        'Machine learning algorithms improving study efficiency by 35%',
        'Interactive data visualization dashboards',
        'Comprehensive security protocols and Docker deployment'
      ],
      status: 'Completed',
      gradient: 'from-purple-400 to-blue-500',
      metrics: { users: '200+', efficiency: '35%', accuracy: '92%' }
    },
    {
      title: 'Dark Web Scraping System',
      tech: ['Python', 'Tor', 'BeautifulSoup', 'Selenium', 'Docker', 'MongoDB'],
      period: 'Nov 2024 – Dec 2024',
      description: 'Secure local environment for cybersecurity research with comprehensive security protocols',
      features: [
        'Engineered secure local environment for cybersecurity research',
        'Specialized web scraping tools using Python',
        'Interactive data visualization dashboards',
        'GraphQL integration for efficient data querying'
      ],
      status: 'Completed',
      gradient: 'from-red-400 to-orange-500',
      metrics: { security: '99.9%', data: '10GB+', tools: '15+' }
    },
    {
      title: 'Doctor Appointment Booking System',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Razorpay API'],
      period: 'Sep 2024 – Oct 2024',
      description: 'Full-stack healthcare application with JWT authentication and payment gateway',
      features: [
        'JWT authentication for secure user management',
        'Razorpay payment gateway integration',
        'Responsive admin dashboard with scheduling algorithms',
        'Automated notification system via email integration'
      ],
      status: 'Completed',
      gradient: 'from-green-400 to-teal-500',
      metrics: { uptime: '99.5%', bookings: '500+', rating: '4.9/5' }
    },
    {
      title: 'Mentor-Mentorship Platform',
      tech: ['MERN Stack', 'Socket.io', 'Redux', 'Real-time Messaging'],
      period: 'Mar 2025 – Present',
      description: 'Platform connecting mentors with mentees featuring user matching and progress tracking',
      features: [
        'Advanced user matching algorithms',
        'Real-time messaging with Socket.io',
        'Progress tracking dashboard for enhanced UX',
        'Comprehensive analytics and reporting system'
      ],
      status: 'In Development',
      gradient: 'from-blue-400 to-cyan-500',
      metrics: { matches: '150+', satisfaction: '95%', features: '20+' }
    }
  ];

  const experience = [
    {
      role: 'Software Engineer Intern',
      company: 'R4C Tech',
      location: 'Remote',
      period: 'Mar 2025 – Present',
      achievements: [
        'Developing mentor-mentorship platform with advanced user matching algorithms',
        'Implementing real-time messaging features using Socket.io for seamless communication',
        'Creating progress tracking dashboard enhancing user experience by 40%',
        'Leading development of comprehensive analytics system for platform optimization'
      ],
      color: 'blue'
    },
    {
      role: 'React Native Developer Intern',
      company: 'ViasMobotech',
      location: 'Remote',
      period: 'Jan 2025 – Mar 2025',
      achievements: [
        'Developed mobile application for mutual fund tracking using React Native and Redux',
        'Created 15+ reusable UI components reducing development time by 30%',
        'Integrated RESTful APIs for real-time financial data with 99.9% uptime',
        'Implemented state management solutions improving app performance by 25%'
      ],
      color: 'purple'
    },
    {
      role: 'Software Engineer Intern',
      company: 'OptaCloud',
      location: 'Remote',
      period: 'Oct 2024 – Jan 2025',
      achievements: [
        'Developed "Hire Expert" and "Become Expert" platform connecting professionals with clients',
        'Optimized API integration improving load times by 25% through efficient caching',
        'Implemented comprehensive user authentication and authorization system',
        'Created responsive design ensuring 95% mobile compatibility across devices'
      ],
      color: 'green'
    }
  ];

  const achievements = [
    { icon: Users, title: 'ACM Club Web Lead', desc: 'Leading web development team, improved engagement by 50%' },
    { icon: Award, title: 'Academic Excellence', desc: 'CGPA: 9.0 in Information Technology' },
    { icon: Code, title: 'Hackathon Achiever', desc: 'Top 12/48 teams - Newton School, Rank 22/680 - PCCOE' },
    { icon: Zap, title: 'Performance Expert', desc: '35% efficiency improvement in AI study assistant' }
  ];

  // Typing animation component
  const TypingAnimation = ({ texts, className }) => {
    const [currentText, setCurrentText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
      const timeout = setTimeout(() => {
        const fullText = texts[currentIndex % texts.length];
        
        if (isDeleting) {
          setCurrentText(fullText.substring(0, currentText.length - 1));
        } else {
          setCurrentText(fullText.substring(0, currentText.length + 1));
        }

        if (!isDeleting && currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1000);
        } else if (isDeleting && currentText === '') {
          setIsDeleting(false);
          setCurrentIndex(prev => prev + 1);
        }
      }, isDeleting ? 50 : 100);

      return () => clearTimeout(timeout);
    }, [currentText, isDeleting, currentIndex, texts]);

    return (
      <span className={className}>
        {currentText}
        <span className="animate-pulse">|</span>
      </span>
    );
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5"></div>
        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-xl z-50 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-3xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                &lt;TN/&gt;
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`relative px-4 py-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                    activeSection === item.toLowerCase() 
                      ? 'text-blue-400 bg-blue-500/10' 
                      : 'hover:text-blue-400 hover:bg-slate-800'
                  }`}
                >
                  {item}
                  {activeSection === item.toLowerCase() && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-400"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden relative z-10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="w-8 h-8 flex flex-col justify-center items-center">
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? 'max-h-64 pb-4' : 'max-h-0'}`}>
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item, i) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="block w-full text-left py-3 px-4 hover:text-blue-400 hover:bg-slate-800 transition-all duration-200 rounded-lg"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative top-28">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="space-y-8">
            {/* Animated Profile Circle with Image */}
            <div className="relative mx-auto w-40 h-40 mb-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-spin"></div>
              <div className="absolute inset-2 rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                {/* Replace with your actual image path */}
                <img 
                  src="/tejas-image.png"
                  alt="Tejas Navale" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to Terminal icon if image fails to load
                    e.target.style.display = 'none';
                    const fallback = document.getElementById('profile-fallback');
                    if (fallback) fallback.style.display = 'block';
                  }}
                />
                <Terminal id="profile-fallback" className="w-12 h-12 text-blue-400 animate-pulse hidden" />
              </div>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
              <TypingAnimation 
                texts={['Tejas Navale']}
                className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
              />
            </h1>

            <div className="text-2xl sm:text-3xl lg:text-4xl text-slate-300 mb-8 h-16">
              <TypingAnimation 
                texts={[
                  'Software Engineer',
                  'MERN Stack Developer', 
                  'React Native Expert',
                  'Full Stack Developer',
                  'AI/ML Enthusiast'
                ]}
                className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold"
              />
            </div>

            <p className="text-xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed">
              Information Technology graduate specializing in <span className="text-blue-400 font-semibold">FULL stack</span> and 
              <span className="text-purple-400 font-semibold"> React Native development</span>. Building innovative solutions with 
              <span className="text-pink-400 font-semibold"> AI/ML integration</span> that impact real users. Currently expanding my expertise in 
              <span className="text-cyan-400 font-semibold animate-pulse"> ICP Blockchain project development</span>.
            </p>

            {/* Animated Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-2xl mx-auto">
              {[
                { number: '9.0', label: 'CGPA', color: 'blue' },
                { number: '200+', label: 'Users Served', color: 'green' },
                { number: '50%', label: 'Engagement Up', color: 'purple' },
                { number: '35%', label: 'Efficiency Gain', color: 'pink' }
              ].map((stat, i) => (
                <div key={i} className={`p-4 rounded-xl bg-gradient-to-br from-${stat.color}-500/10 to-${stat.color}-600/5 border border-${stat.color}-500/20 hover:scale-110 transition-all duration-300`}>
                  <div className={`text-2xl font-bold text-${stat.color}-400`}>{stat.number}</div>
                  <div className="text-slate-400 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center relative top-10">
              <button
                onClick={() => scrollToSection('projects')}
                className="group px-10 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl font-bold text-lg hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View My Work
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="px-10 py-4 border-2 border-slate-400 rounded-xl font-bold text-lg hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 hover:border-blue-400 hover:scale-110 transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="animate-bounce">
              <ChevronDown className="w-8 h-8 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Interactive Cursor Effect */}
        <div 
          className="fixed w-6 h-6 pointer-events-none z-50 mix-blend-difference"
          style={{
            left: mousePosition.x - 12,
            top: mousePosition.y - 12,
            background: 'radial-gradient(circle, rgba(59,130,246,0.8) 0%, transparent 70%)',
            borderRadius: '50%',
            transition: 'all 0.1s ease-out'
          }}
        ></div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-24 px-4 sm:px-6 relative top-20 lg:px-8 transition-all duration-1000 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent relative top-10">
              About Me
            </span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center relative top-28">
            <div className="space-y-8">
              <div className="relative">
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-blue-400 to-purple-400 rounded"></div>
                <p className="text-xl text-slate-300 leading-relaxed pl-8">
                  I'm a <span className="text-blue-400 font-semibold">passionate Software Engineer</span> and recent 
                  Information Technology graduate with expertise in MERN stack , FULL stack and React Native development. Currently 
                  pursuing BE from PVGCOET Pune with an outstanding <span className="text-purple-400 font-semibold">9.0 CGPA</span>.
                </p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-400 to-pink-400 rounded"></div>
                <p className="text-xl text-slate-300 leading-relaxed pl-8">
                  As <span className="text-pink-400 font-semibold">Web and Design Team Lead at ACM Club</span>, I've 
                  improved engagement by 50% and mentor junior developers in modern web technologies. I believe in 
                  building solutions that <span className="text-green-400 font-semibold">create real impact</span> through innovation.
                </p>
              </div>

              {/* Achievement Cards */}
              <div className="grid grid-cols-2 gap-4 pt-8">
                {achievements.map((achievement, i) => (
                  <div key={i} className="group p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 hover:border-blue-500/50 hover:scale-105 transition-all duration-300">
                    <achievement.icon className="w-8 h-8 text-blue-400 mb-3 group-hover:animate-pulse" />
                    <h4 className="font-bold text-blue-400 mb-1">{achievement.title}</h4>
                    <p className="text-sm text-slate-400">{achievement.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Animated Code Window */}
            <div className="relative">
              <div className="bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div className="ml-4 text-slate-400 text-sm">~/tejas-portfolio</div>
                </div>
                <div className="p-6 font-mono text-sm">
                  <div className="text-green-400">$ npm run dev</div>
                  <div className="text-blue-400 mt-2">✓ Local: http://localhost:3000</div>
                  <div className="text-purple-400">✓ Network: use --host to expose</div>
                  <div className="text-slate-400 mt-2">ready in 412ms.</div>
                  <div className="mt-4 text-slate-300">
                    <span className="text-blue-400">const</span> developer = {'{'}
                  </div>
                  <div className="ml-4 text-slate-300">
                    name: <span className="text-green-400">'Tejas Navale'</span>,
                  </div>
                  <div className="ml-4 text-slate-300">
                    role: <span className="text-green-400">'Software Engineer'</span>,
                  </div>
                  <div className="ml-4 text-slate-300">
                    cgpa: <span className="text-green-400">9.0</span>,
                  </div>
                  <div className="ml-4 text-slate-300">
                    passion: <span className="text-green-400">'AI-Powered Solutions'</span>
                  </div>
                  <div className="text-slate-300">{'}'}</div>
                  <div className="mt-2 text-blue-400 animate-pulse">▊</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`py-24 relative top-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30 transition-all duration-1000 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Professional Journey
            </span>
          </h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 hidden md:block"></div>
            
            <div className="space-y-12">
              {experience.map((job, index) => (
                <div key={index} className={`relative group transition-all duration-700 delay-${index * 200}`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full hidden md:block group-hover:scale-150 transition-transform duration-300"></div>
                  
                  <div className="md:ml-20 bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                      <div>
                        <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                          {job.role}
                        </h3>
                        <p className="text-xl text-purple-400 font-semibold">{job.company}</p>
                      </div>
                      <div className="text-slate-400 mt-4 lg:mt-0 space-y-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-blue-400" />
                          <span className="font-medium">{job.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-purple-400" />
                          <span className="font-medium">{job.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid gap-4">
                      {job.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-all duration-300 group/item">
                          <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 group-hover/item:scale-150 transition-transform"></div>
                          <p className="text-slate-300 flex-1">{achievement}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div key={index} className={`group relative bg-gradient-to-br ${project.gradient} p-0.5 rounded-2xl hover:scale-105 hover:rotate-1 transition-all duration-500`}>
                <div className="bg-slate-900 rounded-2xl p-8 h-full relative overflow-hidden">
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-pink-400/20"></div>
                  </div>
                  
                  <div className="relative z-10">
                    {/* Project Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          project.status === 'Completed' 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                            : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <div className="text-slate-400">
                        <Code className="w-6 h-6 group-hover:text-blue-400 group-hover:animate-spin transition-all duration-300" />
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-3 py-1 bg-slate-800/50 text-blue-400 rounded-lg text-sm border border-blue-500/20 hover:border-blue-400/50 hover:scale-110 transition-all duration-200"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <p className="text-slate-400 text-sm mb-4 font-medium">{project.period}</p>
                    <p className="text-slate-300 mb-6 leading-relaxed">{project.description}</p>

                    {/* Project Features */}
                    <div className="space-y-3 mb-6">
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3 group/feature">
                          <Star className="w-4 h-4 text-yellow-400 mt-1 group-hover/feature:animate-spin" />
                          <span className="text-slate-400 text-sm leading-relaxed">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Project Metrics */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      {Object.entries(project.metrics).map(([key, value], i) => (
                        <div key={i} className="text-center p-3 bg-slate-800/30 rounded-lg border border-slate-700/30">
                          <div className="text-lg font-bold text-blue-400">{value}</div>
                          <div className="text-xs text-slate-500 capitalize">{key}</div>
                        </div>
                      ))}
                    </div>

                    <button className="flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold group/btn transition-all duration-300">
                      <ExternalLink className="w-5 h-5 group-hover/btn:rotate-45 transition-transform" />
                      View Project Details
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-24 px-4 sm:px-6 lg:px-8 bg-slate-800/30 transition-all duration-1000 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-16 text-center">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Technical Arsenal
            </span>
          </h2>
          
          {/* Skill Categories */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mb-16">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <div key={category} className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  {category === 'frontend' && <Palette className="w-8 h-8 text-blue-400" />}
                  {category === 'backend' && <Server className="w-8 h-8 text-purple-400" />}
                  {category === 'database' && <Database className="w-8 h-8 text-green-400" />}
                  {category === 'tools' && <Cpu className="w-8 h-8 text-pink-400" />}
                  <h3 className="text-2xl font-bold capitalize bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {category}
                  </h3>
                </div>
                
                <div className="space-y-4">
                  {skillList.map((skill, i) => (
                    <div key={i} className="group">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{skill.icon}</span>
                          <span className="text-slate-300 font-medium">{skill.name}</span>
                        </div>
                        <span className="text-blue-400 font-bold">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse"
                          style={{ 
                            width: isVisible.skills ? `${skill.level}%` : '0%',
                            transitionDelay: `${categoryIndex * 200 + i * 100}ms`
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Coding Languages Showcase */}
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-8 text-slate-300">
              Programming Languages & Technologies
            </h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {['JavaScript', 'Python', 'Java', 'C++', 'Git', 'Docker', 'GraphQL', 'Firebase', 'Google Cloud Platform'].map((skill, i) => (
                <div 
                  key={i}
                  className="group px-6 py-3 bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl border border-slate-600 hover:border-blue-500/50 hover:scale-110 hover:rotate-2 transition-all duration-300 cursor-pointer"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <span className="text-slate-300 font-semibold group-hover:text-blue-400 transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Code Stats */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {[
              { label: 'Lines of Code', value: '15,000+', icon: Code, color: 'blue' },
              { label: 'Projects Completed', value: '10+', icon: Globe, color: 'purple' },
              { label: 'Users Impacted', value: '200+', icon: Users, color: 'pink' }
            ].map((stat, i) => (
              <div key={i} className={`text-center p-8 bg-gradient-to-br from-${stat.color}-500/10 to-${stat.color}-600/5 rounded-2xl border border-${stat.color}-500/20 hover:scale-110 transition-all duration-300 group`}>
                <stat.icon className={`w-12 h-12 text-${stat.color}-400 mx-auto mb-4 group-hover:animate-bounce`} />
                <div className={`text-4xl font-bold text-${stat.color}-400 mb-2`}>{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-24 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Build Something Amazing
            </span>
          </h2>
          <p className="text-xl text-slate-300 mb-16 max-w-3xl mx-auto leading-relaxed">
            Ready to turn your ideas into reality? I'm passionate about creating 
            <span className="text-blue-400 font-semibold"> innovative AI-powered solutions</span> that make a difference. 
            Let's collaborate and build the future together!
          </p>
          
          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <a
              href="mailto:ias.tejasnavale10@gmail.com"
              className="group relative p-8 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl border border-blue-500/20 hover:border-blue-400/50 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500"
            >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-blue-500/20 rounded-xl group-hover:animate-pulse">
                  <Mail className="w-8 h-8 text-blue-400" />
                </div>
                <div className="text-left">
                  <div className="text-xl font-bold text-white mb-1">Email Me</div>
                  <div className="text-slate-400 group-hover:text-blue-400 transition-colors">
                    ias.tejasnavale10@gmail.com
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            </a>
            
            <a
              href="tel:+918600194737"
              className="group relative p-8 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-2xl border border-green-500/20 hover:border-green-400/50 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-500"
            >
              <div className="flex items-center gap-6">
                <div className="p-4 bg-green-500/20 rounded-xl group-hover:animate-pulse">
                  <Phone className="w-8 h-8 text-green-400" />
                </div>
                <div className="text-left">
                  <div className="text-xl font-bold text-white mb-1">Call Me</div>
                  <div className="text-slate-400 group-hover:text-green-400 transition-colors">
                    +91 8600194737
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
            </a>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center gap-6 flex-wrap">
            {/* GitHub Link */}
            <a
              href="https://github.com/TejasNavale10"
              className="group relative flex items-center gap-4 px-8 py-4 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/20 border border-slate-700/50 hover:border-blue-500/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex items-center gap-3">
                <div className="p-2 bg-slate-700/50 rounded-lg group-hover:bg-blue-500/20 transition-colors duration-300">
                  <Github className="w-6 h-6 text-slate-300 group-hover:text-white group-hover:animate-bounce" />
                </div>
                <span className="font-semibold text-slate-200 group-hover:text-white transition-colors">GitHub</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </a>

            {/* LeetCode Link */}
            <a
              href="https://leetcode.com/u/TejasNavale10/"
              className="group relative flex items-center gap-4 px-8 py-4 bg-gradient-to-br from-orange-700/20 to-orange-600/10 rounded-2xl transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-orange-500/30 border border-orange-600/30 hover:border-orange-400/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex items-center gap-3">
                <div className="p-2 bg-orange-700/30 rounded-lg group-hover:bg-orange-500/30 transition-colors duration-300">
                  <Code className="w-6 h-6 text-amber-300 group-hover:text-white group-hover:animate-pulse" />
                </div>
                <span className="font-semibold text-amber-200 group-hover:text-white transition-colors">LeetCode</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-amber-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </a>

            {/* LinkedIn Link - Fixed URL */}
            <a
              href="https://www.linkedin.com/in/tejas-navale-86b686235"
              className="group relative flex items-center gap-4 px-8 py-4 bg-gradient-to-br from-blue-800/20 to-blue-700/10 rounded-2xl transition-all duration-500 hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/30 border border-blue-600/30 hover:border-blue-400/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10 flex items-center gap-3">
                <div className="p-2 bg-blue-700/30 rounded-lg group-hover:bg-blue-500/30 transition-colors duration-300">
                  <Linkedin className="w-6 h-6 text-blue-300 group-hover:text-white group-hover:animate-bounce" />
                </div>
                <span className="font-semibold text-blue-200 group-hover:text-white transition-colors">LinkedIn</span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-cyan-500 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
            </a>
          </div>

          {/* Call to Action */}
          <div className="mt-16 p-8 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-2xl border border-blue-500/20">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Ready to Start Your Next Project?
            </h3>
            <p className="text-slate-300 mb-6">
              I'm currently available for internships and exciting opportunities. 
              Let's discuss how we can bring your vision to life with cutting-edge technology!
            </p>
            <button 
              onClick={() => window.open('mailto:ias.tejasnavale10@gmail.com', '_blank')}
              className="px-8 py-3 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl font-bold hover:scale-110 hover:shadow-xl transition-all duration-300"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-slate-900/50 border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <div className="text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                &lt;TN/&gt;
              </span>
            </div>
            <p className="text-slate-400 mb-6">
              Crafted with ❤️ using React.js, Tailwind CSS & Next.js
            </p>
            
            {/* Footer Links */}
            <div className="flex justify-center gap-8 mb-8">
              {[
                { href: 'mailto:ias.tejasnavale10@gmail.com', icon: Mail, label: 'Email' },
                { href: 'https://github.com/TejasNavale10', icon: Github, label: 'GitHub' },
                { href: 'https://leetcode.com/u/TejasNavale10/', icon: Code, label: 'LeetCode' },
                { href: 'https://www.linkedin.com/in/tejas-navale-86b686235', icon: Linkedin, label: 'LinkedIn' }
              ].map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className="group p-3 bg-slate-800/50 rounded-xl border border-slate-700/50 hover:border-blue-500/50 hover:scale-110 transition-all duration-300"
                >
                  <link.icon className="w-6 h-6 text-slate-400 group-hover:text-blue-400 transition-colors" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="border-t border-slate-700/50 pt-8 text-center">
            <p className="text-slate-500">
              &copy; 2025 Tejas Navale. All rights reserved. | 
              <span className="text-blue-400"> Open for internships & opportunities</span>
            </p>
          </div>
        </div>
      </footer>

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-slate-800 z-50">
        <div 
          className="h-full bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 transition-all duration-150"
          style={{ 
            width: `${(window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%` 
          }}
        ></div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(147, 51, 234, 0.4); }
        }
        
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        
        .animate-shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;