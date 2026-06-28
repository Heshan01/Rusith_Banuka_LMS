import { Award, BookOpen, GraduationCap } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 items-center">

          {/* Left Side: Premium Image Container */}
          <div className="about-image-container">
            <div className="image-wrapper card-panel">
              <div className="image-placeholder">
                <img src="/images/Myprofile.png" alt="Rusith Bhanuka" className="about-img" />
              </div>
            </div>

            {/* Floating Experience Badge */}
            <div className="experience-badge card-panel">
              <span className="years text-gold">Grade</span>
              <span className="text">12 & 13 A/L</span>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="about-content">
            <div className="section-header">
              <h2 className="section-title sinhala-text">
                රුසිත් <span className="text-gold">භානුක</span>
              </h2>
            </div>

            <p className="about-bio">
              කොළඹ විශ්වවිද්‍යාලයේ ඉංජිනේරු තාක්ෂණවේදය (Instrumentation & Automation) පිළිබඳ උපාධිධාරියෙකු වන රුසිත් භානුක, උසස් පෙළ ඉංජිනේරු තාක්ෂණවේදය (Engineering Technology) විෂයය සඳහා ශ්‍රී ලංකාවේ ප්‍රමුඛතම ගුරුවරයෙකි.
            </p>

            <p className="about-bio">
              ඔහුගේ ඉගැන්වීම් රටාව තුළින් සිසුන්ගේ ප්‍රායෝගික කුසලතා සහ න්‍යායාත්මක දැනුම වර්ධනය කරමින් ඉහළම ප්‍රතිඵල කරා ඔවුන්ව මෙහෙයවයි.
            </p>

            <div className="credentials-grid">
              <div className="credential-item card-panel">
                <div className="icon-wrapper">
                  <GraduationCap className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="sinhala-text">B.Sc. (Hons) Eng. Tech</h4>
                  <p className="text-muted text-sm">University of Colombo</p>
                </div>
              </div>

              <div className="credential-item card-panel">
                <div className="icon-wrapper">
                  <Award className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="sinhala-text">ප්‍රමුඛතම ගුරුවරයා</h4>
                  <p className="text-muted text-sm">Engineering Technology</p>
                </div>
              </div>

              <div className="credential-item card-panel">
                <div className="icon-wrapper">
                  <BookOpen className="text-gold" size={24} />
                </div>
                <div>
                  <h4 className="sinhala-text">ප්‍රායෝගික පුහුණුව</h4>
                  <p className="text-muted text-sm">Instrumentation & Automation</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
