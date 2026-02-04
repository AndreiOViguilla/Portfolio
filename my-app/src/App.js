import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack marketplace with real-time inventory and payment processing",
      tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
      color: "#FFFFFF"
    },
    {
      title: "Cloud Infrastructure",
      description: "Microservices architecture deployed on AWS with CI/CD pipeline",
      tech: ["Docker", "Kubernetes", "AWS", "Jenkins"],
      color: "#CCCCCC"
    },
    {
      title: "Real-Time Analytics",
      description: "Data processing pipeline handling millions of events per day",
      tech: ["Python", "Redis", "MongoDB", "WebSocket"],
      color: "#888888"
    }
  ];

  const skills = [
    { 
      name: "JavaScript", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      description: "ES6+, Async/Await, Modern JS"
    },
    { 
      name: "TypeScript", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
      description: "Type Safety, Interfaces, Generics"
    },
    { 
      name: "React", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      description: "Hooks, Context, Components"
    },
    { 
      name: "Next.js", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
      description: "SSR, Server Components, Routing"
    },
    { 
      name: "Node.js", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      description: "Backend, Event-Driven, NPM"
    },
    { 
      name: "Express.js", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
      description: "REST APIs, Middleware, Routing"
    },
    { 
      name: "Python", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      description: "Data Processing, Automation"
    },
    { 
      name: "Django", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
      description: "Web Framework, ORM, Admin"
    },
    { 
      name: "C#", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
      description: "OOP, .NET, Backend Development"
    },
    { 
      name: "Java", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
      description: "OOP, Spring, Enterprise Apps"
    },
    { 
      name: "C++", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      description: "Systems Programming, Performance"
    },
    { 
      name: "SQL", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      description: "Database Queries, Optimization"
    },
    { 
      name: "HTML", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      description: "Semantic Markup, Accessibility"
    },
    { 
      name: "CSS", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      description: "Responsive Design, Flexbox, Grid"
    },
    { 
      name: "PostgreSQL", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
      description: "Relational DB, ACID, Indexing"
    },
    { 
      name: "MongoDB", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
      description: "NoSQL, Document Store, Atlas"
    },
    { 
      name: "MySQL", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
      description: "Relational DB, Queries, PHPMyAdmin"
    },
    { 
      name: "AWS", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
      description: "Cloud Services, EC2, S3, Lambda"
    },
    { 
      name: "Docker", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
      description: "Containers, Images, Compose"
    },
    { 
      name: "Kubernetes", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
      description: "Orchestration, Scaling, Deployment"
    },
    { 
      name: "Unity", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg",
      description: "Game Development, 2D/3D, URP"
    },
    { 
      name: "Qt", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/qt/qt-original.svg",
      description: "Cross-platform GUI, C++"
    },
    { 
      name: "Git", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
      description: "Version Control, Branching, Merging"
    },
    { 
      name: "GitHub", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      description: "Collaboration, CI/CD, Actions"
    },
    { 
      name: "VS Code", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      description: "Code Editor, Extensions, Debugging"
    },
    { 
      name: "Android Studio", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/androidstudio/androidstudio-original.svg",
      description: "Android Development, IDE, Emulator"
    },
    { 
      name: "gRPC", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grpc/grpc-original.svg",
      description: "RPC Framework, Protobuf"
    },
    { 
      name: "TensorFlow", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
      description: "Machine Learning, Neural Networks"
    },
    { 
      name: "Blender", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg",
      description: "3D Modeling, Animation, Rendering"
    },
    { 
      name: "Figma", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
      description: "UI/UX Design, Prototyping"
    },
    { 
      name: "Canva", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg",
      description: "Graphic Design, Templates"
    },
    { 
      name: "GIMP", 
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gimp/gimp-original.svg",
      description: "Image Editing, Open Source"
    }
  ];

  return (
    <div className="App">
      {/* Custom Cursor */}
      <div 
        className="custom-cursor"
        style={{
          left: `${cursorPos.x}px`,
          top: `${cursorPos.y}px`
        }}
      />
      
      {/* Scroll Progress */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-brand">André</div>
        <div className="nav-links">
          <a href="#home" onClick={() => setActiveSection('home')}>Home</a>
          <a href="#about" onClick={() => setActiveSection('about')}>About</a>
          <a href="#projects" onClick={() => setActiveSection('projects')}>Projects</a>
          <a href="#contact" onClick={() => setActiveSection('contact')}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
          <div className="gradient-orb orb-3"></div>
        </div>
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">Full Stack</span>
            <span className="title-line">Engineer</span>
          </h1>
          <p className="hero-subtitle">Building scalable solutions from frontend to backend</p>
          <div className="hero-cta">
            <button className="btn-primary">View Work</button>
            <button className="btn-secondary">Get in Touch</button>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-top">
            <div className="about-text">
              <p className="lead">
                I'm a full stack software engineer specializing in building scalable web applications and cloud infrastructure.
              </p>
              <p>
                With expertise across the entire technology stack—from database design to frontend interfaces—I architect 
                and deliver robust solutions that handle real-world complexity. I thrive on solving challenging technical 
                problems and optimizing systems for performance and reliability.
              </p>
            </div>
            <div className="about-image">
              <div className="image-frame">
                <img src="https://via.placeholder.com/400x400/1a1a1a/ffffff?text=Your+Photo" alt="Profile" />
              </div>
            </div>
          </div>
          <div className="skills-section">
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div key={index} className="skill-container" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="skill-icon">
                    <img src={skill.icon} alt={skill.name} />
                  </div>
                  <div className="skill-content">
                    <h4 className="skill-name">{skill.name}</h4>
                    <p className="skill-description">{skill.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">Featured Work</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div 
                key={index} 
                className="project-card"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="project-number">0{index + 1}</div>
                <div 
                  className="project-accent"
                  style={{ backgroundColor: project.color }}
                ></div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <button className="project-link">View Project →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Let's Connect</h2>
          <div className="contact-content">
            <div className="contact-info">
              <p className="contact-text">
                Looking for a full stack engineer? Let's discuss how I can help build your next project.
              </p>
              <div className="contact-methods">
                <a href="mailto:andrei.o.viguilla@gmail.com" className="contact-method">
                  <span className="method-icon">✉</span>
                  <span className="method-text">andrei.o.viguilla@gmail.com</span>
                </a>
                <a href="https://github.com/AndreiOViguilla" className="contact-method">
                  <span className="method-icon">⚡</span>
                  <span className="method-text">Github</span>
                </a>
                <a href="https://www.linkedin.com/in/andrei-dominic-viguilla-a5a55a325/" className="contact-method">
                  <span className="method-icon">💼</span>
                  <span className="method-text">Linkedin</span>
                </a>
              </div>
            </div>
            <form className="contact-form">
              <input type="text" placeholder="Your Name" className="form-input" />
              <input type="email" placeholder="Your Email" className="form-input" />
              <textarea placeholder="Your Message" rows="5" className="form-input"></textarea>
              <button type="submit" className="btn-primary">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 André. Crafted with passion.</p>
      </footer>
    </div>
  );
}

export default App;