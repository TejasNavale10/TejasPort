import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'GreenTrace Agricultural Platform',
      description: 'E-commerce platform connecting farmers with merchants using mobile-first React.js design with real-time inventory tracking and supply chain management.',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=300&fit=crop',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Socket.io', 'Express.js'],
      category: 'fullstack',
      status: 'In Progress',
      features: [
        'Real-time messaging with Socket.io',
        'Supply chain management system',
        'Mobile-first responsive design',
        'RESTful APIs with JWT authentication'
      ],
      github: 'https://github.com/nikhilchavan2004/greentrace',
      live: '#',
      duration: 'July 2025 – Present'
    },
    {
      id: 2,
      title: 'Finxl Business School Website',
      description: 'Comprehensive MBA college website with dynamic content management, JWT authentication and mobile-friendly design achieving 40% load time improvement.',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=500&h=300&fit=crop',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT'],
      category: 'fullstack',
      status: 'Completed',
      features: [
        'Dynamic content management system',
        'JWT authentication',
        'Third-party service integration',
        '40% performance improvement'
      ],
      github: 'https://github.com/nikhilchavan2004/finxl-website',
      live: '#',
      duration: 'Dec 2024 – Feb 2025'
    },
    {
      id: 3,
      title: 'Zeta Blogs Platform',
      description: 'Full-stack blogging platform with Google OAuth authentication serving 50+ users, featuring CRUD operations and admin dashboard with role-based access control.',
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=500&h=300&fit=crop',
      technologies: ['React.js', 'Redux Toolkit', 'Node.js', 'MongoDB', 'Google OAuth'],
      category: 'fullstack',
      status: 'Completed',
      features: [
        'Google OAuth authentication',
        'CRUD operations with image upload',
        'Admin dashboard with Redux Toolkit',
        'Role-based access control'
      ],
      github: 'https://github.com/nikhilchavan2004/zeta-blogs',
      live: '#',
      duration: 'November 2024'
    },
    {
      id: 4,
      title: 'Personal Portfolio Website',
      description: 'Modern, responsive portfolio website built with React.js featuring smooth animations, dark mode, and optimized performance.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop',
      technologies: ['React.js', 'CSS3', 'JavaScript', 'Responsive Design'],
      category: 'frontend',
      status: 'Completed',
      features: [
        'Smooth scroll animations',
        'Responsive design',
        'Modern UI/UX',
        'Performance optimized'
      ],
      github: 'https://github.com/nikhilchavan2004/portfolio',
      live: '#',
      duration: '2024'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'fullstack', label: 'Full Stack' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'backend', label: 'Backend' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title fade-in">Featured Projects</h2>
        
        <div className="projects-filters fade-in">
          {filters.map(filter => (
            <button
              key={filter.key}
              className={`filter-btn ${activeFilter === filter.key ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={project.id} className={`project-card fade-in`} style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <i className="fab fa-github"></i>
                    </a>
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link">
                      <i className="fas fa-external-link-alt"></i>
                    </a>
                  </div>
                </div>
                <div className="project-status">
                  <span className={`status ${project.status.toLowerCase().replace(' ', '-')}`}>
                    {project.status}
                  </span>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-duration">{project.duration}</span>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="project-tech">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta fade-in">
          <p>Want to see more of my work?</p>
          <a href="https://github.com/nikhilchavan2004" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <i className="fab fa-github"></i>
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;