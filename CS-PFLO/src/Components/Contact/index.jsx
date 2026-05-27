import { FiMail, FiLinkedin, FiGithub } from 'react-icons/fi';
import './index.css';

export default function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <span className="contact-subtitle">What's Next...?</span>
        <h2 className="contact-title">Get In Touch.</h2>
        
        <p className="contact-description">
          I am currently looking for new opportunities as a Full-Stack Engineer. Whether you have a question, 
          want to discuss a potential project, or just want to say hi, my inbox is always open! I will do my best to get back to you as soon as possible.
        </p>

        <a href="mailto:chandunaidu.sunkara@gmail.com" className="email-button">
          <FiMail className="button-icon" /> Say Hello
        </a>

        <div className="contact-socials-fallback">
          <a href="https://github.com/ChanduNaidu055" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub />
          </a>
          <a href="https://www.linkedin.com/in/chandunaidu055" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
        </div>
      </div>
    </section>
  );
}