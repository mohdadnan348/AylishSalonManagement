import "./Footer.css";
import { ArrowUpRight, CalendarDays, Phone, MessageCircle, Mail, MapPin, Clock3 } from "lucide-react";
import logo from "../../../assets/logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      {/* ================= CTA SECTION ================= */}
      <div className="footer-cta">
        <h2>Ready to Transform Your Look?</h2>
        <p>
          Book your appointment today and experience the luxury of
          AYlish Salon
        </p>

        <div className="cta-actions">
          <Link to="/appointment" className="cta-btn primary">
            <CalendarDays size={17} aria-hidden="true" /> Book Online
          </Link>

          <a href="tel:+919935562426" className="cta-btn outline">
            <Phone size={17} aria-hidden="true" /> Call Now
          </a>

          <a
            href="https://wa.me/916306795485"
            target="_blank"
            rel="noreferrer"
            className="cta-btn outline"
          >
            <MessageCircle size={17} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>

      {/* ================= FOOTER MAIN ================= */}
      <div className="footer-main">
        <div className="footer-col brand">
          <div className="brand-logo"><img src={logo} alt="Aylish Salon"/><strong>AYLISH SALON</strong></div>
          <p>
            Where Beauty Meets Elegance. Experience premium salon
            services in a luxurious and comfortable environment.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/packages">Packages</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/appointment">Book Appointment</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul>
            <li><Phone size={16} aria-hidden="true" /> <a href="tel:+919935562426">+91 99355 62426</a></li>
            <li><MessageCircle size={16} aria-hidden="true" /> <a href="https://wa.me/916306795485" target="_blank" rel="noopener noreferrer">+91 63067 95485</a></li>
            <li><Mail size={16} aria-hidden="true" /> <a href="mailto:aylishsalon@gmail.com">aylishsalon@gmail.com</a>
</li>
            <li>
              <MapPin size={16} aria-hidden="true" /> <span>105/68 Ghadi Wali Masjid,<br />
                  Hafeez Building, Chaman Ganj,<br />
                  Colonelganj, Kanpur</span>
            </li>
          </ul>

         
        </div>

        <div className="footer-col">
          <h4>Opening Hours</h4>
          <ul>
            <li><Clock3 size={16} aria-hidden="true" /> 10:00 AM – 11:00 PM</li>
            <li><span className="footer-closed-dot" aria-hidden="true" /> Closed on Tuesday</li>
          </ul>
        </div>
      </div>

      {/* ================= BOTTOM ================= */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {new Date().getFullYear()} Aylish Salon. All rights reserved.</p>
          <div className="footer-developer">
            <a className="footer-developer-brand" href="https://mirextech.in/" target="_blank" rel="noopener noreferrer">
              <span><small>Designed &amp; developed by</small><strong>MirexTech <ArrowUpRight size={14} aria-hidden="true" /></strong></span>
            </a>
            <div className="footer-developer-enquiry">
              <small>Need a website for your business?</small>
              <a href="https://wa.me/919336176580?text=Hi%20MirexTech%2C%20I%20saw%20the%20Aylish%20Salon%20website%20and%20would%20like%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer"><MessageCircle size={16} aria-hidden="true" /> Contact Developer <ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
