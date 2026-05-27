import { Link } from 'react-router-dom';
import './index.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo-container">
        <img src="/CS_logo.jpeg" alt="CN Logo" className="nav-logo-img" />
        <span className="logo-text">PORTFOLIO.</span>
      </Link>
      
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" style={{color: 'var(--accent-color)'}}>
          Resume
        </a>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}