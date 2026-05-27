import { FaGithub as GhIcon, FaLinkedin as LiIcon, FaPython as PyIcon, FaJs as JsIcon, FaReact as ReIcon, FaNodeJs as NodeIcon, FaBootstrap as BsIcon, FaHtml5 as HtmlIcon, FaCss3Alt as CssIcon, FaDatabase as DbIcon, FaGitAlt as GitIcon, FaGraduationCap as EduIcon, FaComments as CommIcon, FaLightbulb as IdeaIcon, FaCode as OopsIcon } from 'react-icons/fa';
import { SiExpress, SiDjango, SiFastapi, SiMongodb, SiGmail, SiOpenai, SiGithubcopilot } from 'react-icons/si';
import { MdDevices, MdApi } from 'react-icons/md';
import './index.css';

export default function About() {
  return (
    <section className="about-section">
      <h2 className="section-title">About Me</h2>

      <div className="bento-grid">
        {/* CARD 1: BIO & SOCIALS */}
        <div className="bento-card card-main">
          <h3>The Developer</h3>
          <p>
            Hello! My name is Chandu Naidu. I am a highly motivated Full-Stack Developer with deep expertise in building scalable web applications. My absolute core specialties lie in engineering clean code paradigms and bridging the gap between back-end reliability and front-end interactivity.
          </p>
          <div className="about-social-links">
            <a href="https://github.com/ChanduNaidu055" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GhIcon /></a>
            <a href="https://www.linkedin.com/in/chandunaidu055" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LiIcon /></a>
            <a href="mailto:chandunaidu.sunkara@gmail.com" aria-label="Email"><SiGmail /></a>
          </div>
        </div>

        {/* CARD 2: EDUCATION */}
        <div className="bento-card card-edu">
          <div className="card-header-icon"><EduIcon className="accent-icon" /></div>
          <h3>Education</h3>
          <div className="edu-details">
            <h4>MS / MSc in Computer Science</h4>
            <p className="edu-meta">Graduated: 2020</p>
            <div className="cgpa-badge">8.13 CGPA</div>
          </div>
        </div>

        {/* CARD 3: CORE STACK */}
        <div className="bento-card card-core-skills">
          <h3>Core Full-Stack</h3>
          <div className="skills-icon-grid">
            <div className="skill-tag"><JsIcon /> JavaScript</div>
            <div className="skill-tag"><PyIcon /> Python</div>
            <div className="skill-tag"><ReIcon /> React.js</div>
            <div className="skill-tag"><NodeIcon /> Node.js</div>
            <div className="skill-tag"><SiExpress /> Express.js</div>
            <div className="skill-tag"><SiMongodb /> MongoDB</div>
            <div className="skill-tag"><DbIcon /> SQL</div>
            <div className="skill-tag"><HtmlIcon /> HTML</div>
            <div className="skill-tag"><CssIcon /> CSS</div>
            <div className="skill-tag"><BsIcon /> Bootstrap</div>
          </div>
        </div>

        {/* CARD 4: OTHER TECHNICAL SKILLS */}
        <div className="bento-card card-other-skills">
          <h3>Architecture & UI Architecture</h3>
          <div className="skills-icon-grid compact">
            <div className="skill-tag"><MdApi /> REST APIs</div>
            <div className="skill-tag"><SiDjango /> Django</div>
            <div className="skill-tag"><SiFastapi /> FastAPI</div>
            <div className="skill-tag"><GitIcon /> Git</div>
            <div className="skill-tag"><OopsIcon /> OOPS</div>
            <div className="skill-tag"><MdDevices /> Responsive Design</div>
            <div className="skill-tag"><CssIcon /> Flexbox</div>
          </div>
        </div>

        {/* CARD 5: AI CAPABILITIES */}
        <div className="bento-card card-ai">
          <div className="ai-stars">
            <SiOpenai /> <SiGithubcopilot />
          </div>
          <h3>AI Innovation Hub</h3>
          <p>
            Familiar with advanced Large Language Models and engineering ecosystems including GPT, GEMINI, and Copilot. Strong understanding of leveraging contextual models, functional API integrations, and smart system automations.
          </p>
        </div>

        {/* CARD 6: SOFT SKILLS */}
        <div className="bento-card card-soft">
          <h3>Professional Mindset</h3>
          <ul>
            <li><CommIcon className="bullet-icon"/> Clear communication & technical presentation</li>
            <li><IdeaIcon className="bullet-icon"/> Rapid assimilation of new web technologies</li>
            <li><OopsIcon className="bullet-icon"/> Relentless experimentation with AI architectures</li>
          </ul>
        </div>
      </div>
    </section>
  );
}