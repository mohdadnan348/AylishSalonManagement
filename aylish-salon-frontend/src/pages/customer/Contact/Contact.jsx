import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">
      {/* ================= HERO ================= */}
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Get in touch with AYlish Salon.</p>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="contact-container">
        {/* Left: Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>

          <ul>
            <li>
              <span>📞</span>
              <div>
                <strong>Phone</strong>
                <p>+91 98765 43210</p>
              </div>
            </li>

            <li>
              <span>✉️</span>
              <div>
                <strong>Email</strong>
                <p>aylishsalon@gmail.com</p>
              </div>
            </li>

            <li>
              <span>📍</span>
              <div>
                <strong>Address</strong>
                <p>
                  105/68 Ghadi Wali Masjid, Hafeez Building, Chaman Ganj, Kanpur
                </p>
              </div>
            </li>

            <li>
              <span>🕒</span>
              <div>
                <strong>Opening Hours</strong>
                <p>10:00 AM – 11:00 PM (Closed Tuesday)</p>
              </div>
            </li>
          </ul>

          {/* Map placeholder */}
          <div className="map-box">
            <a href="https://www.google.com/maps/search/?api=1&query=Ghadi+Wali+Masjid+Chaman+Ganj+Kanpur" target="_blank" rel="noreferrer">Open directions in Google Maps</a>
          </div>
        </div>

        {/* Right: Form */}
        <div className="contact-form-box">
          <h3>Send a Message</h3>

          <form className="contact-form" onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);window.open("https://wa.me/919876543210?text="+encodeURIComponent(`Hello Aylish Salon, ${d.get("name")} (${d.get("email")}, ${d.get("phone")}): ${d.get("message")}`),"_blank","noopener,noreferrer");}}>
            <input type="text" name="name" required placeholder="Your Name" />
            <input type="email" name="email" required placeholder="Your Email" />
            <input type="tel" name="phone" required placeholder="Phone Number" />
            <textarea name="message" required placeholder="Your Message"></textarea>

            <button type="submit">Send via WhatsApp</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
