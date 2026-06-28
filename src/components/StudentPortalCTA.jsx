import { MonitorPlay, ArrowRight } from 'lucide-react';
import './StudentPortalCTA.css';

const StudentPortalCTA = () => {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-content card-panel text-center">
          <div className="cta-icon-wrapper animate-pulse-gold">
            <MonitorPlay size={40} className="text-gold" />
          </div>
          
          <h2 className="cta-title sinhala-text">Student Portal</h2>
          
          <p className="cta-desc sinhala-text">
            ඔබගේ අධ්‍යාපන කටයුතු වඩාත් පහසු කරගැනීම සඳහා අපගේ නවීනතම ශිෂ්‍ය ද්වාරය වෙත පිවිසෙන්න.
          </p>
          
          <a 
            href="https://heshansamarasingha.dev" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-warning btn-large"
          >
            Login Here
            <ArrowRight size={20} style={{ marginLeft: '8px' }} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default StudentPortalCTA;
