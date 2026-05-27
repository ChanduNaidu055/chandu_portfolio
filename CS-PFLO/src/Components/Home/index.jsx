import { useNavigate } from 'react-router-dom';
import './index.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="home-container">
      <div className="home-content">
        <h1>Hi, I'm <br/><span className="highlight">Chandu Naidu</span>.</h1>
        <h2>I build robust full-stack applications.</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '500px' }}>
          I am a Full-Stack Developer specializing in the MERN stack (MongoDB, Express, React, Node.js). 
          I focus on architecting and building seamless, end-to-end digital experiences—from secure databases to dynamic user interfaces.
        </p>

        <button className="cta-button" onClick={() => navigate('/projects')}>
          Check out my work →
        </button>
      </div>
      
      <div className="home-visual">
        <img src="/chandu (2).jpeg" alt="Chandu Naidu" className="profile-photo" />
      </div>
    </section>
  );
}