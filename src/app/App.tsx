import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import ParticleBackground from './components/ParticleBackground';
import TypewriterText from './components/TypewriterText';
import ProjectCard from './components/ProjectCard';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, ChevronDown } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle');
  const [formErrors, setFormErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = 'Enter a valid email';
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleFormChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setFormErrors(prev => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) { setFormErrors(errors); return; }
    setFormStatus('sending');
    try {
      const res = await fetch('https://formspree.io/f/mqegrwlb', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, email: formData.email, message: formData.message }),
      });
      if (res.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 4000);
      }
    } catch {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 4000);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent">
            Piyush Kaushal
          </h1>
          <div className="h-1 w-64 bg-[#111111] rounded-full overflow-hidden mx-auto">
            <motion.div
              className="h-full bg-gradient-to-r from-[#00d4ff] to-[#7c3aed]"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5 }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#111111] z-50">
        <div
          className="h-full bg-gradient-to-r from-[#00d4ff] to-[#7c3aed]"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <ParticleBackground />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-40 backdrop-blur-md bg-black/50 border-b border-[#00d4ff]/20 mt-1"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent">
            PK
          </a>
          <div className="hidden md:flex gap-8">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-[#00d4ff] transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00d4ff] group-hover:w-full transition-all" />
              </a>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative px-6">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.1)_0%,transparent_70%)]" />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center relative z-10 max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h1 className="text-7xl md:text-9xl font-bold mb-6 relative">
              <span className="bg-gradient-to-r from-[#00d4ff] via-[#7c3aed] to-[#00d4ff] bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Piyush Kaushal
              </span>
              <div className="absolute -inset-4 bg-gradient-to-r from-[#00d4ff]/20 to-[#7c3aed]/20 blur-3xl -z-10" />
            </h1>
          </motion.div>

          <div className="text-2xl md:text-4xl mb-8 h-16 flex items-center justify-center text-[#a0a0a0]">
            <TypewriterText
              texts={[
                'Full Stack Developer',
                'MERN Stack Expert',
                'React.js Developer',
                'Building Digital Products'
              ]}
              className="text-[#00d4ff]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex gap-4 justify-center mb-12"
          >
            <a
              href="#projects"
              className="px-8 py-4 bg-gradient-to-r from-[#00d4ff] to-[#06b6d4] text-black font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all transform hover:scale-105"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border-2 border-[#7c3aed] text-white font-semibold rounded-lg hover:bg-[#7c3aed]/20 hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all transform hover:scale-105"
            >
              Hire Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-6 justify-center"
          >
            <a href="https://github.com/piyush2kaushal" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:piyushkaushal101@gmail.com" className="hover:text-[#00d4ff] transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <ChevronDown className="w-8 h-8 text-[#00d4ff]" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center py-20 px-6">
        <div className="max-w-6xl w-full">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent"
          >
            About Me
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="w-64 h-64 mx-auto rounded-full bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] p-1">
                <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-8xl font-bold text-[#00d4ff]">
                  PK
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#00d4ff]/20 to-[#7c3aed]/20 blur-3xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-lg text-[#a0a0a0] leading-relaxed mb-6">
                I'm Piyush Kaushal, a Full Stack MERN Developer with real production experience. I've built live admin panels,
                POS systems, e-commerce platforms, and business web apps. Currently working as a Full Stack Developer at GMark
                Technologies (WFH). MCA graduate from Chandigarh University with AI/ML specialization. Passionate about clean code,
                modern UI, and shipping real products.
              </p>
              <div className="space-y-2 mb-8">
                <p className="text-[#00d4ff]"><strong>DOB:</strong> 02 May 2003</p>
                <p className="text-[#00d4ff]"><strong>Location:</strong> Ambala, Haryana</p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Real Projects', value: '5+' },
                  { label: 'Years Experience', value: '1+' },
                  { label: 'Apps Managed Solo', value: '3' },
                  { label: 'Technologies', value: '10+' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-[#111111] border border-[#00d4ff]/20 rounded-lg p-4 text-center hover:border-[#00d4ff] transition-colors"
                  >
                    <div className="text-3xl font-bold text-[#00d4ff]">{stat.value}</div>
                    <div className="text-sm text-[#a0a0a0]">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent"
          >
            Skills
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { category: 'FRONTEND', skills: ['React.js', 'Redux', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Bootstrap'] },
              { category: 'BACKEND', skills: ['Node.js', 'Express.js', 'REST APIs'] },
              { category: 'DATABASE', skills: ['MongoDB', 'MongoDB Compass', 'SQL'] },
              { category: 'TOOLS', skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'WordPress'] },
              { category: 'OTHER', skills: ['C', 'C++', 'DSA', 'MS Office'] }
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#111111] border border-[#00d4ff]/20 rounded-lg p-6 hover:border-[#00d4ff] hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-all"
              >
                <h3 className="text-xl font-bold text-[#00d4ff] mb-4">{category.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-[#1a1a1a] text-sm rounded-full border border-[#7c3aed]/30 text-[#a0a0a0] hover:text-white hover:border-[#7c3aed] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent"
          >
            Projects
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="ProFinderr Bizz Web & Admin Panel"
              type="Business Web + Admin Panel"
              company="GMark Technologies"
              description="Solo-built centralized admin panel controlling 3 live applications — ProFinderr User App, Bizz App & Bizz Web. Features include Dashboard, POS (Point of Sale), Invoice & Returns management, Customer management, Product & Service management, Subscription & business control."
              tech={['React.js', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'REST API']}
              isLive
            />
            <ProjectCard
              title="E-Commerce Web Application"
              type="Full Stack E-Commerce"
              description="Full MERN stack e-commerce platform with secure user authentication, email verification, cart management, and Razorpay payment gateway integration."
              tech={['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Razorpay', 'JWT']}
            />
            <ProjectCard
              title="Pharmacy Distributor Management System"
              type="Business Web App"
              description="Complete pharmacy distribution management system for tracking inventory, orders, and distributor operations."
              tech={['MERN Stack']}
            />
            <ProjectCard
              title="Mobile Repair Company Website"
              type="Business Website"
              description="Professional website for a mobile repair company with service listings, booking, and admin management."
              tech={['MERN Stack', 'React.js']}
            />
            <ProjectCard
              title="Vedanta School Website"
              type="Educational Web"
              description="Modern school website with information portal, announcements, and admin panel for school management."
              tech={['React.js', 'Node.js']}
            />
            <ProjectCard
              title="Etacoss Restaurant Website"
              type="Restaurant Web App"
              description="Restaurant website with menu display, online ordering system, and restaurant management features."
              tech={['MERN Stack']}
            />
            <ProjectCard
              title="Care Home Service Provider"
              type="Service Business Web"
              description="Professional care home and home care service provider website with service listings and contact management."
              tech={['React.js', 'Node.js']}
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent"
          >
            Experience
          </motion.h2>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#00d4ff] to-[#7c3aed]" />

            {[
              {
                title: 'Full Stack Developer',
                company: 'GMark Technologies, Panchkula',
                period: 'Aug 2025 – Present',
                type: 'Work From Home',
                description: 'Working as sole frontend developer on ProFinderr Bizz Web & Admin Panel. Managing 3 live applications solo.'
              },
              {
                title: 'Full Stack Developer Intern',
                company: 'GMark Technologies',
                period: 'May 2025 – Jul 2025',
                type: 'Work From Home',
                description: '3-month internship focusing on Admin Panel development (frontend + backend modules).'
              }
            ].map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`relative mb-12 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto md:text-left'} md:w-1/2`}
              >
                <div className="absolute left-0 md:left-auto md:right-[-8px] top-0 w-4 h-4 bg-[#00d4ff] rounded-full border-4 border-black md:hidden" />
                <div className="absolute hidden md:block right-[-8px] top-0 w-4 h-4 bg-[#00d4ff] rounded-full border-4 border-black" />

                <div className="bg-[#111111] border border-[#00d4ff]/20 rounded-lg p-6 hover:border-[#00d4ff] hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-all ml-8 md:ml-0">
                  <div className="text-[#00d4ff] font-semibold">{job.period}</div>
                  <h3 className="text-xl font-bold mt-2">{job.title}</h3>
                  <div className="text-[#a0a0a0] mb-2">{job.company} | {job.type}</div>
                  <p className="text-sm text-[#a0a0a0]">{job.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent"
          >
            Education
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { degree: 'MCA', institution: 'Chandigarh University', period: '2023–2025', specialization: 'AI/ML Specialization', grade: 'Grade A' },
              { degree: 'B.Sc Computer Science', institution: 'SD College Ambala', period: '2020–2023', grade: '81%' },
              { degree: 'Full Stack Coaching', institution: 'Edureka', period: '2024–2025', grade: 'A+ Grade' },
              { degree: '12th Non-Med', institution: 'SMS Public School', period: '2019–2020', grade: '85%' }
            ].map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#111111] border border-[#00d4ff]/20 rounded-lg p-6 hover:border-[#00d4ff] hover:shadow-[0_0_30px_rgba(0,212,255,0.2)] transition-all"
              >
                <h3 className="text-xl font-bold text-[#00d4ff]">{edu.degree}</h3>
                <div className="text-[#a0a0a0] mt-2">{edu.institution}</div>
                <div className="text-sm text-[#7c3aed] mt-1">{edu.period}</div>
                {edu.specialization && <div className="text-sm text-[#a0a0a0] mt-1">{edu.specialization}</div>}
                <div className="text-white font-semibold mt-2">{edu.grade}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent"
          >
            Certificates
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Python Full Stack Web Dev', issuer: 'Edureka', period: '2024–2025' },
              { title: 'Postman API Fundamentals', issuer: 'Student Expert Certificate', period: '2024' },
              { title: 'JavaScript Practical Crash Course', issuer: 'Udemy', period: '2024' }
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#111111] border border-[#7c3aed]/20 rounded-lg p-6 hover:border-[#7c3aed] hover:shadow-[0_0_30px_rgba(124,58,237,0.2)] transition-all"
              >
                <h3 className="text-lg font-bold text-white mb-2">{cert.title}</h3>
                <div className="text-[#00d4ff]">{cert.issuer}</div>
                <div className="text-sm text-[#a0a0a0] mt-1">{cert.period}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admin Panel Showcase */}
      <section id="admin" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#111111] to-[#1a1a1a] border border-[#00d4ff]/30 rounded-lg p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.1)_0%,transparent_70%)]" />
            <div className="relative z-10">
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent">
                Portfolio Admin Panel
              </h2>
              <p className="text-lg text-[#a0a0a0] mb-6">
                This portfolio is managed via a custom admin panel built with MERN stack
              </p>
              <div className="inline-block px-6 py-3 bg-[#00d4ff]/10 border border-[#00d4ff] rounded-lg">
                <code className="text-[#00d4ff]">MongoDB + Express + React + Node.js</code>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] bg-clip-text text-transparent"
          >
            Get In Touch
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-[#00d4ff] mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Email</h3>
                  <a href="mailto:piyushkaushal101@gmail.com" className="text-[#a0a0a0] hover:text-[#00d4ff] transition-colors">
                    piyushkaushal101@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-[#00d4ff] mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Phone</h3>
                  <a href="tel:7082852764" className="text-[#a0a0a0] hover:text-[#00d4ff] transition-colors">
                    7082852764
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-[#00d4ff] mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Location</h3>
                  <p className="text-[#a0a0a0]">Preet Nagar Barara, Ambala, Haryana</p>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="font-semibold mb-4">Connect with me</h3>
                <div className="flex gap-4">
                  <a href="https://github.com/piyush2kaushal" target="_blank" rel="noopener noreferrer" className="p-3 bg-[#111111] border border-[#00d4ff]/20 rounded-lg hover:border-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all">
                    <Github className="w-6 h-6" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-[#111111] border border-[#00d4ff]/20 rounded-lg hover:border-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all">
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a href="https://piyush2kaushal.github.io/Portfolio/" target="_blank" rel="noopener noreferrer" className="p-3 bg-[#111111] border border-[#00d4ff]/20 rounded-lg hover:border-[#00d4ff] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all">
                    <ExternalLink className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
              onSubmit={handleFormSubmit}
            >
              {formStatus === 'success' ? (
                <div className="p-6 bg-[#00d4ff]/10 border border-[#00d4ff]/40 rounded-lg text-center">
                  <div className="text-3xl mb-2">✅</div>
                  <p className="text-[#00d4ff] font-semibold text-lg">Message Sent!</p>
                  <p className="text-[#a0a0a0] text-sm mt-1">Piyush will get back to you soon.</p>
                </div>
              ) : (
                <>
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleFormChange}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 bg-[#111111] border border-[#00d4ff]/20 rounded-lg focus:border-[#00d4ff] focus:outline-none focus:shadow-[0_0_20px_rgba(0,212,255,0.2)] transition-all text-white placeholder:text-[#a0a0a0]"
                    />
                    {formErrors.name && <p className="text-red-400 text-xs mt-1 ml-1">{formErrors.name}</p>}
                  </div>
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleFormChange}
                      placeholder="Your Email"
                      className="w-full px-4 py-3 bg-[#111111] border border-[#00d4ff]/20 rounded-lg focus:border-[#00d4ff] focus:outline-none focus:shadow-[0_0_20px_rgba(0,212,255,0.2)] transition-all text-white placeholder:text-[#a0a0a0]"
                    />
                    {formErrors.email && <p className="text-red-400 text-xs mt-1 ml-1">{formErrors.email}</p>}
                  </div>
                  <div>
                    <textarea
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleFormChange}
                      placeholder="Your Message"
                      className="w-full px-4 py-3 bg-[#111111] border border-[#00d4ff]/20 rounded-lg focus:border-[#00d4ff] focus:outline-none focus:shadow-[0_0_20px_rgba(0,212,255,0.2)] transition-all text-white placeholder:text-[#a0a0a0] resize-none"
                    />
                    {formErrors.message && <p className="text-red-400 text-xs mt-1 ml-1">{formErrors.message}</p>}
                  </div>
                  {formStatus === 'error' && (
                    <p className="text-red-400 text-sm text-center">Something went wrong. Please try again.</p>
                  )}
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full px-6 py-3 bg-gradient-to-r from-[#00d4ff] to-[#06b6d4] text-black font-semibold rounded-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all transform hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </>
              )}
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[#00d4ff]/20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[#a0a0a0]">
            Built with React.js by <span className="text-[#00d4ff] font-semibold">Piyush Kaushal</span>
          </p>
          <div className="flex gap-6 justify-center mt-4">
            <a href="https://github.com/piyush2kaushal" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-colors text-[#a0a0a0]">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-colors text-[#a0a0a0]">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}