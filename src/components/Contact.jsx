import { Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const WhatsAppIcon = ({ size, className }) => (
  <svg viewBox="0 0 448 512" width={size} height={size} fill="currentColor" className={className}>
    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.5c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.3l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.3-186.6 184.3zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
  </svg>
);

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const message = formData.get('message');

    const email = 'rusithbhanuka@example.com';
    const subject = encodeURIComponent('Contact from Website');
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\n\nMessage:\n${message}`);

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    } else {
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`, '_blank');
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="text-center section-header">
          <h2 className="section-title">Contact <span className="text-gold">Us</span></h2>
        </div>

        <div className="grid grid-cols-2 gap-8 contact-grid">
          
          {/* Left: Contact Info */}
          <div className="contact-info flex-col justify-center">
            
            <div className="contact-card card-panel">
              <div className="icon-wrapper">
                <Phone className="text-gold" size={28} />
              </div>
              <div className="contact-details">
                <h3>Phone Number</h3>
                <a href="tel:0773402519" className="contact-link">077 340 2519</a>
              </div>
            </div>

            <div className="contact-card card-panel">
              <div className="icon-wrapper">
                <WhatsAppIcon className="text-gold" size={28} />
              </div>
              <div className="contact-details">
                <h3>WhatsApp</h3>
                <a href="https://wa.me/94773402519" target="_blank" rel="noopener noreferrer" className="contact-link">077 340 2519</a>
              </div>
            </div>

            <div className="contact-card card-panel">
              <div className="icon-wrapper">
                <MapPin className="text-gold" size={28} />
              </div>
              <div className="contact-details">
                <h3>Location</h3>
                <p>Moratuwa, Sri Lanka</p>
              </div>
            </div>

          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-wrapper card-panel">
            <h3 className="form-title">Send a Message</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" required placeholder="Your Name" />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" required placeholder="07X XXX XXXX" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" required placeholder="Write your message here..."></textarea>
              </div>
              
              <button type="submit" className="btn btn-warning submit-btn">
                Send Message <Send size={18} style={{ marginLeft: '8px' }} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
