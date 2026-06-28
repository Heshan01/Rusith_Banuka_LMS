import { useInView } from 'react-intersection-observer';
import { BookOpen, Target, Video, PenTool, TrendingUp } from 'lucide-react';
import './WorkProcess.css';

const processSteps = [
  {
    icon: <BookOpen size={24} />,
    title: 'විෂය නිර්දේශය ආවරණය',
    desc: 'සියලුම සිද්ධාන්ත කොටස් ඉතා සරලව හා පැහැදිලිව මුල සිට සරලව ආවරණය කිරීම.',
  },
  {
    icon: <Target size={24} />,
    title: 'ප්‍රායෝගික පරීක්ෂණ',
    desc: 'නූතන තාක්ෂණික උපකරණ භාවිතයෙන් ප්‍රායෝගික පරීක්ෂණ සිදුකරමින් විෂය තවදුරටත් තහවුරු කිරීම.',
  },
  {
    icon: <Video size={24} />,
    title: 'Smart Learning',
    desc: 'Smart Board හා නවීන තාක්ෂණය යොදාගනිමින් සංකීර්ණ කොටස් පහසුවෙන් ග්‍රහණය කර ගැනීමට සැලැස්වීම.',
  },
  {
    icon: <PenTool size={24} />,
    title: 'ප්‍රශ්න පත්‍ර සාකච්ඡාව',
    desc: 'පසුගිය විභාග ප්‍රශ්න හා අනුමාන ප්‍රශ්න පත්‍ර සාකච්ඡා කරමින් විභාගයට නිසි පුහුණුවක් ලබා දීම.',
  },
  {
    icon: <TrendingUp size={24} />,
    title: 'අඛණ්ඩ ඇගයීම',
    desc: 'සෑම පාඩමක් අවසානයේම පරීක්ෂණ පවත්වා දරුවන්ගේ ප්‍රගතිය නිරීක්ෂණය කිරීම.',
  }
];

const WorkProcess = () => {
  return (
    <section id="process" className="section process-section">
      <div className="container">
        <div className="text-center section-header">
          <h2 className="section-title sinhala-text">අපගේ <span className="text-gold">ගමන් මග</span></h2>
          <p className="text-muted sinhala-text" style={{ maxWidth: '600px', margin: '0 auto' }}>
            විශිෂ්ට ප්‍රතිඵලයක් කරා දරුවන් රැගෙන යන අපගේ ක්‍රමවේදය
          </p>
        </div>

        <div className="timeline">
          {processSteps.map((step, index) => {
            const [ref, inView] = useInView({
              triggerOnce: true,
              threshold: 0.2,
            });

            return (
              <div 
                key={index} 
                ref={ref}
                className={`timeline-item ${inView ? 'in-view' : ''}`}
              >
                <div className="timeline-marker">
                  <div className="marker-dot"></div>
                </div>
                
                <div className="timeline-content card-panel">
                  <div className="step-number text-gold">0{index + 1}</div>
                  <div className="step-icon-wrapper">
                    <span className="text-gold">{step.icon}</span>
                  </div>
                  <h3 className="step-title sinhala-text">{step.title}</h3>
                  <p className="step-desc sinhala-text">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WorkProcess;
