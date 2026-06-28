import { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import './Hero.css';

const slides = [
  {
    bg: '/images/home_background.jpg',
    title: (
      <>
        ඉංජිනේරු <span className="text-gold">අනාගතය</span> ගොඩනගමු
      </>
    ),
    subtitle: 'ශ්‍රී ලංකාවේ ප්‍රමුඛ A/L ඉංජිනේරු තාක්ෂණවේදී ගුරුවරයා',
    badge: 'Grade 12 & 13 | Engineering Technology',
    actionLink: 'https://heshansamarasingha.dev',
    actionText: 'Student Portal',
    isAltFont: false,
    animType: 'fade-up'
  },
  {
    bg: '/images/home_background1.jpg',
    title: (
      <>
        ඔබේ <span className="text-gold">අධ්‍යාපනය</span> නව මානයකට
      </>
    ),
    subtitle: 'අපගේ නවතම Student Portal හරහා ඕනෑම වෙලාවක බාධාවකින් තොරව සම්බන්ධ වන්න.',
    badge: 'New Feature | Smart Learning',
    actionLink: 'https://heshansamarasingha.dev',
    actionText: 'Login Now',
    isAltFont: true,
    animType: 'slide-right'
  },
  {
    bg: '/images/home_background2.jpg',
    title: (
      <>
        ප්‍රායෝගික හා <span className="text-gold">ප්‍රශ්න පත්‍ර</span> පන්ති
      </>
    ),
    subtitle: 'විභාගයට පෙර ඉහළම පුහුණුවක් ලබා දෙමින් විශිෂ්ට ප්‍රතිඵලයක් කරා දරුවන් මෙහෙයවීම.',
    badge: 'Paper Class & Practical Guide',
    actionLink: '#process',
    actionText: 'Learn More',
    isAltFont: true,
    animType: 'zoom-in'
  },
  {
    bg: '/images/home_background3.jpg',
    title: (
      <>
        මාර්ගගත හා <span className="text-gold">භෞතික</span> පන්ති
      </>
    ),
    subtitle: 'දිවයිනේ ඕනෑම තැනක සිට පහසුවෙන් සම්බන්ධ විය හැකි මාර්ගගත පන්ති සහ අංගසම්පූර්ණ භෞතික පන්ති.',
    badge: 'Online & Physical Classes',
    actionLink: '#contact',
    actionText: 'Join Now',
    isAltFont: true,
    animType: 'flip-up'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 20000); // 20s auto-change
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const goToSlide = (index) => setCurrentSlide(index);

  return (
    <section id="home" className="hero-section">

      {/* Background Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-bg ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide.bg})` }}
        ></div>
      ))}

      <div className="hero-overlay"></div>

      <div className="container hero-container">

        {/* Navigation Arrows */}
        <button className="slider-nav prev-arrow" onClick={prevSlide} aria-label="Previous Slide">
          <ChevronLeft size={32} />
        </button>
        <button className="slider-nav next-arrow" onClick={nextSlide} aria-label="Next Slide">
          <ChevronRight size={32} />
        </button>

        {/* Slide Content */}
        <div className="hero-content-wrapper">
          {slides.map((slide, index) => (
            <div 
              key={index} 
              className={`hero-content anim-${slide.animType} ${index === currentSlide ? 'active-content' : ''}`}
            >
              <h1 className={`hero-title ${slide.isAltFont ? 'alt-font' : 'sinhala-text'}`}>{slide.title}</h1>
              <p className={`hero-subtitle ${slide.isAltFont ? 'alt-font-sub' : 'sinhala-text'}`}>{slide.subtitle}</p>
              
              <div className="badge hero-badge">
                {slide.badge}
              </div>

              <div className="hero-actions">
                <a href={slide.actionLink} target={slide.actionLink.startsWith('http') ? "_blank" : "_self"} rel="noopener noreferrer" className="btn btn-warning btn-large animate-pulse-gold">
                  {slide.actionText}
                  <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                </a>
                <a href="#contact" className="btn btn-dark btn-large">
                  Contact Us
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Slider Dots */}
        <div className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active-dot' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>

      </div>

      <a href="#about" className="scroll-indicator text-white">
        <ChevronDown size={32} className="animate-float" />
      </a>
    </section>
  );
};

export default Hero;
