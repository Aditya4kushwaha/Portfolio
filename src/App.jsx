import React, { useEffect, useState } from 'react';
import './index.css';
import { SiX, SiGithub, SiReact, SiJavascript, SiTypescript, SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiTailwindcss, SiFastapi, SiPython, SiSocketdotio, SiNextdotjs } from 'react-icons/si';
import { MdEmail } from 'react-icons/md';
import { IoDocumentText } from 'react-icons/io5';
import { ArrowUpRight } from 'lucide-react';

const techIcons = {
  "React": SiReact,
  "JavaScript": SiJavascript,
  "TypeScript": SiTypescript,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  "Express": SiExpress,
  "MongoDB": SiMongodb,
  "PostgreSQL": SiPostgresql,
  "Python": SiPython,
  "FastAPI": SiFastapi,
  "Socket.io": SiSocketdotio,
  "Next.js": SiNextdotjs
};

const ShootingStars = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const createStar = () => {
      return {
        id: Math.random(),
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDuration: `${2 + Math.random() * 3}s`,
        animationDelay: `${Math.random() * 5}s`,
      };
    };
    
    // Create initial stars
    const initialStars = Array.from({ length: 15 }, createStar);
    setStars(initialStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="shooting-star"
          style={{
            top: star.top,
            left: star.left,
            animationDuration: star.animationDuration,
            animationDelay: star.animationDelay,
          }}
        />
      ))}
    </div>
  );
};

const SkillTag = ({ Icon, name }) => (
  <div className="flex items-center gap-2 text-gray-300 font-medium text-sm md:text-base">
    {Icon && <Icon className="w-5 h-5 text-gray-400" />}
    <span>{name}</span>
  </div>
);

const ProjectCard = ({ project }) => (
  <div className="bg-[#121212] rounded-xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all flex flex-col h-full w-full max-w-3xl mx-auto md:flex-row relative z-10 group">
    {/* Left/Top: Image Mockup */}
    <div className="w-full md:w-5/12 bg-black p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-gray-800">
      <div className="w-full rounded-lg overflow-hidden border border-gray-800 bg-[#1e1e1e]">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-gray-800 bg-black/50">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
          <div className="ml-2 text-[10px] text-gray-500 font-medium truncate flex-1 text-center pr-6">
            {project.name}
          </div>
        </div>
        <div className="aspect-video relative overflow-hidden bg-black">
           <img 
            src={`/projects/${project.image}.png`}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/600x400?text=' + project.name }}
            alt={project.name}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
           />
        </div>
      </div>
    </div>
    
    {/* Right/Bottom: Content */}
    <div className="p-6 flex flex-col justify-between w-full md:w-7/12">
      <div>
        <div className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-2">PROJECT</div>
        <div className="flex justify-between items-start mb-4 gap-4">
          <h3 className="text-2xl font-bold text-white leading-tight">
            {project.name}
          </h3>
          <div className="flex gap-2 shrink-0">
            {project.liveDemoLink && (
               <a href={project.liveDemoLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1e1e1e] hover:bg-[#2a2a2a] text-white text-xs font-medium rounded-md border border-gray-700 transition-colors">
                 <ArrowUpRight className="w-3.5 h-3.5" />
                 Live
               </a>
            )}
            {project.githubLink && (
               <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 bg-[#1e1e1e] hover:bg-[#2a2a2a] text-white text-xs font-medium rounded-md border border-gray-700 transition-colors">
                 <SiGithub className="w-3.5 h-3.5" />
                 GitHub
               </a>
            )}
          </div>
        </div>
        
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          {project.description}
        </p>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => {
          const TechIcon = techIcons[tech];
          return (
            <span key={tech} className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-gray-300 bg-[#1e1e1e] border border-gray-800 rounded-md">
              {TechIcon && <TechIcon className="w-3.5 h-3.5" />}
              {tech}
            </span>
          );
        })}
      </div>
    </div>
  </div>
);

function App() {
  const [time, setTime] = useState(new Date().toLocaleTimeString('en-US', { hour12: true }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: true }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const projects = [
    {
      name: "Chit Chat",
      image: "chitchat",
      techStack: ["React", "JavaScript", "Tailwind CSS", "Node.js", "MongoDB", "Express", "Socket.io"],
      description: "A real-time chat application built with React and Node.js, featuring real-time messaging, user authentication, and a modern UI.",
      liveDemoLink: "https://chat-app-three-inky-99.vercel.app/",
      githubLink: "https://github.com/Aditya4kushwaha/Chat-App",
    },
    {
      name: "Chat with PDF",
      image: "chatwithpdf",
      techStack: ["Python", "FastAPI", "Google Gemini", "FAISS", "RAG", "SSE"],
      description: "Built a production-grade RAG chatbot that lets users upload PDFs and other documents, ask questions, and receive grounded AI responses with exact page citations, semantic retrieval, reranking, conversation memory, and real-time token streaming.",
      githubLink: "https://github.com/Aditya4kushwaha/Chat-With-Pdf",
    },
    {
      name: "Resume Sync",
      image: "resumeSync",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
      description: "An AI-powered Resume Analyzer that compares resumes with job descriptions to provide skill gap analysis and help in making ATS friendly resume that aligned with Job Description.",
      liveDemoLink: "https://resume-sync-peach.vercel.app/",
      githubLink: "https://github.com/Aditya4kushwaha/ResumeSync",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-gray-100 font-outfit relative selection:bg-gray-800 selection:text-white">
      <ShootingStars />
      
      <main className="max-w-4xl mx-auto px-6 py-16 md:py-24 relative z-10">
        
        {/* Profile Section */}
        <div className="flex flex-col items-center md:items-start md:flex-row gap-6 mb-16">
          <div className="relative group shrink-0">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden border border-gray-700 bg-gray-800/50 p-1">
              <img 
                src="/newpf.png" 
                alt="Aditya Kushwaha" 
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 flex items-center gap-2">
              Aditya Kushwaha <span className="text-xl">✨</span>
            </h1>
            <p className="text-gray-400 text-sm mb-2 font-medium">@adityakush_04</p>
            <p className="text-white font-medium mb-3 tracking-wide">
              Currently Building AI Automation Solutions
            </p>
            <div className="flex items-center gap-3 text-xs font-mono text-gray-500">
              <span className="flex items-center gap-1">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                India
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {time}
              </span>
            </div>
          </div>
        </div>

        {/* Bio Section */}
        <div className="space-y-3 text-gray-300 text-base md:text-lg mb-10 max-w-2xl leading-relaxed">
          <p>Hi, I'm Aditya Kushwaha 👋</p>
          <p>Passionate about building, writing, and turning ideas into products.</p>
          <p>I love creating <span className="text-white font-semibold">AI-powered</span> solutions that solve real-world problems.</p>
          <p>Open to freelance work, internships, and collaborations.</p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-16">
          <a href="https://x.com/adityakush_04" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
            <SiX className="w-4 h-4" /> DM
          </a>
          <a href="mailto:adityakushwahaksn@gmail.com" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
            <MdEmail className="w-4 h-4" /> Email
          </a>
          <a href="https://github.com/Aditya4kushwaha" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
            <SiGithub className="w-4 h-4" /> GitHub
          </a>
          <a href="https://drive.google.com/file/d/107NuG1CSUMWO7QW0GcUSGSCBlufTlEiJ/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
            <IoDocumentText className="w-4 h-4" /> Resume
          </a>
        </div>

        {/* Skills Section */}
        <div className="mb-20">
          <div className="flex items-center mb-8">
            <div className="corner-brackets">
              <div className="corner-brackets-inner">
                <h2 className="text-white font-bold tracking-wide px-2">Skills</h2>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-x-8 gap-y-4 px-2">
            <SkillTag Icon={SiTypescript} name="TypeScript" />
            <SkillTag Icon={SiJavascript} name="JavaScript" />
            <SkillTag Icon={SiReact} name="React" />
            <SkillTag Icon={SiNodedotjs} name="Node.js" />
            <SkillTag Icon={SiExpress} name="Express" />
            <SkillTag Icon={SiMongodb} name="MongoDB" />
            <SkillTag Icon={SiPostgresql} name="PostgreSQL" />
            <SkillTag Icon={SiTailwindcss} name="Tailwind CSS" />
            <SkillTag Icon={SiPython} name="Python" />
            <SkillTag Icon={SiFastapi} name="FastAPI" />
          </div>
        </div>

        {/* Projects Section */}
        <div className="mb-20">
          <div className="flex items-center mb-8">
            <div className="corner-brackets">
              <div className="corner-brackets-inner">
                <h2 className="text-white font-bold tracking-wide px-2">Projects</h2>
              </div>
            </div>
          </div>
          
          <div className="space-y-12">
            {projects.map((project, idx) => (
              <ProjectCard key={idx} project={project} />
            ))}
          </div>
          
          <div className="mt-10 flex justify-center md:justify-end">
            <a href="https://github.com/Aditya4kushwaha?tab=repositories" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
              View All Projects <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mb-20">
          <div className="flex items-center mb-8">
            <div className="corner-brackets">
              <div className="corner-brackets-inner">
                <h2 className="text-white font-bold tracking-wide px-2">Contact</h2>
              </div>
            </div>
          </div>
          
          <div className="border border-dashed border-gray-700 rounded-lg p-8 md:p-12 text-center relative z-10 bg-[#0d0d0d]/80 backdrop-blur-sm">
            <h3 className="text-2xl font-bold text-white mb-4">Get in Touch</h3>
            <p className="text-gray-400 max-w-lg mx-auto mb-8 leading-relaxed">
              I'm always open to new opportunities, collaborations, and interesting projects. Feel free to reach out!
            </p>
            
            <div className="flex flex-wrap justify-center gap-3">
              <a href="https://drive.google.com/file/d/1nSf5jlrzxlW3AVJRLZRIzaX2NEf8Q81m/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
                <IoDocumentText className="w-4 h-4" /> Resume
              </a>
              <a href="https://codolio.com/profile/cpier_69" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg> Coding Profile
              </a>
              <a href="mailto:adityakushwahaksn@gmail.com" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
                <MdEmail className="w-4 h-4" /> Email
              </a>
              <a href="https://github.com/Aditya4kushwaha" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
                <SiGithub className="w-4 h-4" /> GitHub
              </a>
              <a href="https://linkedin.com/in/aadi2005" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white rounded-md border border-gray-800 transition-colors text-sm font-medium">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="text-center pb-8 mt-12">
          <p className="text-gray-500 text-sm italic font-medium">
            Learning deeply. Building thoughtfully. Growing continuously.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;

