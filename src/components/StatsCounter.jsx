import { useState, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import './StatsCounter.css';

const CountUp = ({ end, suffix = '', duration = 2000, startWhen }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startWhen) return;

    let start = 0;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration, startWhen]);

  return <span>{count}{suffix}</span>;
};

const StatsCounter = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  return (
    <section id="stats" className="section stats-section">
      <div className="container">
        <div ref={ref} className="stats-grid">
          
          <div className="stat-card glass-panel">
            <div className="stat-number text-cyan">
              {inView ? <CountUp end={500} suffix="+" startWhen={inView} /> : '0+'}
            </div>
            <div className="stat-label">සිසුන් සංඛ්‍යාව</div>
          </div>

          <div className="stat-card glass-panel">
            <div className="stat-number text-cyan">
              {inView ? <CountUp end={95} suffix="%" startWhen={inView} /> : '0%'}
            </div>
            <div className="stat-label">ප්‍රතිශතය සමත් ශ්‍රේණිය</div>
          </div>

          <div className="stat-card glass-panel">
            <div className="stat-number text-cyan">
              {inView ? <CountUp end={4} suffix="+" startWhen={inView} /> : '0+'}
            </div>
            <div className="stat-label">ඉගැන්වීමේ අත්දැකීම් (Years)</div>
          </div>

          <div className="stat-card glass-panel">
            <div className={`stat-number text-orange ${inView ? 'animate-reveal' : 'hidden'}`}>
              A
            </div>
            <div className="stat-label">ශ්‍රේණිය ඉලක්කය</div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
