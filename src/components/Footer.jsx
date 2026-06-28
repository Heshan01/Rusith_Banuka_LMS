import './Footer.css';

const FacebookIcon = () => (
  <svg viewBox="0 0 320 512" width="20" height="20" fill="currentColor">
    <path d="M279.1 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.4 0 225.4 0c-73.22 0-121.1 44.38-121.1 124.7v70.62H22.89V288h81.39v224h100.2V288z"/>
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 576 512" width="20" height="20" fill="currentColor">
    <path d="M549.7 124.1c-6.28-23.65-24.76-42.28-48.28-48.6C458.8 64 288 64 288 64S117.2 64 74.63 75.46c-23.53 6.32-42 24.95-48.28 48.6-11.41 42.87-11.41 132.3-11.41 132.3s0 89.44 11.41 132.3c6.28 23.65 24.76 42.28 48.28 48.6 42.59 11.41 213.4 11.41 213.4 11.41s170.8 0 213.4-11.41c23.53-6.32 42-24.95 48.28-48.6 11.41-42.87 11.41-132.3 11.41-132.3s0-89.44-11.41-132.3zm-317.5 213.5V175.2l142.7 81.21-142.7 81.2z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 448 512" width="20" height="20" fill="currentColor">
    <path d="M100.3 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.6 0c0 29.7-24.1 54.3-53.81 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.3 61.9 111.3 142.3V448z"/>
  </svg>
);
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top grid grid-cols-2 gap-8">
          
          <div className="footer-brand">
            <h2 className="footer-logo">Rusith <span className="text-gold">Bhanuka</span></h2>
            <p className="footer-desc sinhala-text">
              ශ්‍රී ලංකාවේ ප්‍රමුඛතම උසස් පෙළ ඉංජිනේරු තාක්ෂණවේදය ගුරුවරයා. දරුවන්ගේ අනාගතය වෙනුවෙන් කැපවූ විශිෂ්ට ඉගැන්වීම් රටාව.
            </p>
          </div>

          <div className="footer-links-wrapper">
            <h3 className="footer-title">Quick Links</h3>
            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#process">Process</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </div>
            
            <div className="social-links">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="YouTube">
                <YoutubeIcon />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                <LinkedinIcon />
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Rusith Bhanuka. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
