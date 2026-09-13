import { useState } from "react";
import { techStack } from "./SkillBlocks";
import { ChevronDown, ChevronUp } from "lucide-react";

const projects = [
  {
    name: "Chit Chat",
    image: "chitchat",
    techStack: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Express",
      "Socket.io",
    ],
    description:
      "A real-time chat application built with React and Node.js, featuring real-time messaging, user authentication, and a modern UI.",
    liveDemoLink: "https://chat-app-three-inky-99.vercel.app/",
    githubLink: "https://github.com/Aditya4kushwaha/Chat-App",
  },

  {
    name: "Chat with PDF",
    image: "chatwithpdf",
    techStack: [
      "Python",
      "FastAPI",
      "Google Gemini",
      "FAISS",
      "RAG",
      "SSE",
    ],
    description:
      "Built a production-grade RAG chatbot that lets users upload PDFs and other documents, ask questions, and receive grounded AI responses with exact page citations, semantic retrieval, reranking, conversation memory, and real-time token streaming.",
    githubLink: "https://github.com/Aditya4kushwaha/Chat-With-Pdf",
  },

  {
    name: "Resume Sync",
    image: "resumeSync",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Express",
    ],
    description:
      "An AI-powered Resume Analyzer that compares resumes with job descriptions to provide skill gap analysis and help in making ATS friendly resume that aligned with Job Description.",
    liveDemoLink: "https://resume-sync-peach.vercel.app/",
    githubLink: "https://github.com/Aditya4kushwaha/ResumeSync",
  },

  {
    name: "Meme Centre",
    image: "memecentre",
    techStack: ["React", "JavaScript", "Tailwind CSS"],
    description:
      "Built a meme generator app with a clean UI, allowing users to create custom memes without any mess in ui.",
    liveDemoLink: "https://meme-generator-kappa-brown.vercel.app/",
    githubLink: "https://github.com/Aditya4kushwaha/Meme-Generator",
  },
];

const VISIBLE_COUNT = 2;

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-[var(--card-bg)] border-[3px] border-[var(--border-color)] rounded-none brutalist-shadow hover:shadow-[7px_7px_0px_0px_var(--shadow-color)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 flex flex-col h-full">
      {/* Project Image */}
      <div className="border-b-[3px] border-[var(--border-color)] overflow-hidden bg-neutral-100">
        <img
          src={`projects/${project.image}.png`}
          alt={project.name}
          className="w-full h-auto object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>

      {/* Project Content */}
      <div className="md:p-6 p-4 flex flex-col flex-grow justify-between">
        <div>
          {/* Project Name */}
          <h3 className="text-xl md:text-2xl text-[var(--text-main)] font-outfit font-black uppercase tracking-tight mb-2">
            {project.name}
          </h3>

          {/* Technology Icons */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.techStack.map((techName) => {
              const tech = techStack.find(
                (technology) => technology.name === techName
              );

              const Icon = tech?.Icon;

              return (
                <div
                  key={techName}
                  className="relative group/tooltip p-1.5 bg-[var(--hover-bg)] border border-[var(--border-color)] transition-all duration-150 hover:bg-[var(--accent-neon)] rounded-none cursor-default"
                >
                  {Icon ? (
                    <Icon
                      className={`w-4 h-4 ${
                        tech.colorClass || ""
                      } transition-colors duration-150 group-hover/tooltip:text-black`}
                      style={tech.color ? { color: tech.color } : undefined}
                    />
                  ) : (
                    <span className="text-xs font-black">
                      {techName.charAt(0)}
                    </span>
                  )}

                  {/* Tooltip */}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-black border border-white uppercase tracking-wider font-extrabold rounded-none opacity-0 group-hover/tooltip:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                    {techName}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Description */}
          <p className="text-[var(--text-color)] mb-6 text-sm font-outfit font-medium leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          {/* Live Demo */}
          {project.liveDemoLink && (
            <a
              href={project.liveDemoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group/button flex justify-center items-center gap-2 border-2 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-neon)] hover:text-black p-2 px-4 rounded-none brutalist-shadow-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-100 font-outfit font-black uppercase tracking-wider text-xs cursor-pointer text-[var(--text-main)]"
            >
              <img
                src="icons/internet.png"
                className="invert-[var(--invert-value)] opacity-80 group-hover/button:opacity-100 h-4 duration-150"
                alt=""
              />

              Live Demo
            </a>
          )}

          {/* GitHub */}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group/button flex justify-center items-center gap-2 border-2 border-[var(--border-color)] bg-[var(--card-bg)] hover:bg-[var(--accent-neon)] hover:text-black p-2 px-4 rounded-none brutalist-shadow-sm active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-100 font-outfit font-black uppercase tracking-wider text-xs cursor-pointer text-[var(--text-main)]"
            >
              <img
                src="icons/github.png"
                className="invert-[var(--invert-value)] h-4"
                alt=""
              />

              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll
    ? projects
    : projects.slice(0, VISIBLE_COUNT);

  const hasMore = projects.length > VISIBLE_COUNT;

  return (
    <div className="flex flex-col items-center gap-8 md:w-full w-full px-4">
      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>

      {/* Show More / Less */}
      {hasMore && (
        <button
          onClick={() => setShowAll((prev) => !prev)}
          className="flex items-center gap-2 px-6 py-3 border-[3px] border-[var(--border-color)] bg-[var(--card-bg)] text-[var(--text-main)] hover:bg-[var(--accent-neon)] hover:text-black hover:-translate-x-0.5 hover:-translate-y-0.5 brutalist-shadow-sm transition-all duration-150 text-sm font-black uppercase tracking-wider cursor-pointer"
        >
          {showAll
            ? "Show Less"
            : `+${projects.length - VISIBLE_COUNT} More Projects`}

          {showAll ? (
            <ChevronUp className="w-4 h-4 stroke-[3]" />
          ) : (
            <ChevronDown className="w-4 h-4 stroke-[3]" />
          )}
        </button>
      )}
    </div>
  );
};

export default Projects;