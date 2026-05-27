import { FiFolder, FiExternalLink } from 'react-icons/fi';
import './index.css';

const projectData = [
  {
    id: 1,
    title: "AI Voice Agent For Clinic",
    tagline: "Enabling seamless voice-to-voice medical assistance in regional languages (Telugu, English, Hindi, and Tamil)",
    link: "https://aivoiceagentt.vercel.app/",
    featured: true,
    bullets: [
      "Built a highly responsive medical clinic user interface featuring real-time status indicators, dynamic chat bubbles, and custom hold-to-speak audio controls.",
      "Engineered a persistent, low-latency communication pipeline using FastAPI WebSockets to stream raw binary audio data (.webm) seamlessly between frontend and backend.",
      "Designed a custom automated language detection script leveraging unicode character regex and phonetic keyword mapping to instantly identify spoken regional Indian languages.",
      "Integrated a specialized AI Medical Orchestrator on the backend to evaluate user symptoms, manage distinct session states, and generate context-aware clinical responses.",
      "Implemented real-time dynamic Text-to-Speech (TTS) and Speech-to-Text (STT) streaming pipelines, securely decoding base64 audio data on the fly for native browser playback.",
      "Successfully deployed the distributed architecture using production-grade environments with custom CORS middleware and isolated environment configurations across Vercel and Railway."
    ],
    tech: ["Python", "FastAPI", "WebSockets", "React JS", "JavaScript", "REST API", "Regex", "HTML", "CSS", "Git", "Base64 Encoding"]
  },
  {
    id: 2,
    title: "Nxt Trendz",
    tagline: "E-Commerce Clone inspired by Amazon & Flipkart architectures",
    link: "https://csnxttrendzapp.ccbp.tech",
    featured: false,
    bullets: [
      "Developed a cutting-edge e-commerce platform featuring scalable store navigation structures.",
      "Built dedicated flows for User Login, Dynamic Products Grid, and Product details with React Router, complex components, form inputs, and event handlers.",
      "Enabled secure authentication and session authorization integrated seamlessly via JWT tokens and unified REST API calls."
    ],
    tech: ["React JS", "JS", "CSS", "Bootstrap", "Routing", "REST API", "Local Storage", "JWT Token", "Authentication"]
  },
  {
    id: 3,
    title: "Tasty Kitchens",
    tagline: "Immersive Online Food Ordering Service akin to Swiggy & Zomato",
    link: "https://chandueats.ccbp.tech",
    featured: false,
    bullets: [
      "Constructed a highly engaging digital dining service mapping accurate real-time states.",
      "Set up unique decoupled routes for secure authentication, home display grids, individual restaurant data structures, and stateful cart management using React Router.",
      "Incorporated fluid horizontal carousel components across home configurations using the React Slick engine.",
      "Developed visually striking web views by directly translating production-ready Figma mockups into interactive custom elements."
    ],
    tech: ["HTML", "CSS", "JavaScript", "React JS", "Bootstrap", "React Slick", "Figma", "Client Storage"]
  }
];

export default function Projects() {
  return (
    <section className="projects-section">
      <h2 className="projects-title">Some Things I've Built</h2>
      
      <div className="projects-display">
        {projectData.map((project) => (
          <div 
            key={project.id} 
            className={`project-card ${project.featured ? 'featured-card' : 'standard-card'}`}
          >
            <div className="project-header">
              <div className="project-icons">
                <FiFolder className="folder-icon" />
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="link-icon" aria-label="Project Link">
                  <FiExternalLink />
                </a>
              </div>
              <h3 className="project-title-text">{project.title}</h3>
              <p className="project-tagline">{project.tagline}</p>
            </div>

            <ul className="project-bullet-list">
              {project.bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>

            <div className="project-tech-stack">
              {project.tech.map((techItem, index) => (
                <span key={index} className="tech-item">{techItem}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}