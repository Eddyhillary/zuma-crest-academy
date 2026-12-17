import { useState } from "react";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const emailSubject = encodeURIComponent(formData.subject);
    const emailBody = encodeURIComponent(
      `Name: ${formData.fullName}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:registrar@zumacrest.edu.ng?subject=${emailSubject}&body=${emailBody}`;
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div>
          <span>WE ARE HERE TO HELP</span>
          <h1>Contact Us</h1>
          <p>
            Have a question about admissions, academics or school life?
            We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-intro">
          <span>GET IN TOUCH</span>
          <h2>Let's Start a Conversation</h2>
          <p>
            Reach out to Zuma Crest Academy. Our team will be happy to
            assist you with your enquiries.
          </p>
        </div>

        <div className="contact-layout">
          {/* CONTACT INFORMATION */}
          <div className="contact-information">
            <h2>Contact Information</h2>
            <p className="contact-info-text">
              You can reach us through the details below.
            </p>

            <div className="contact-info-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Our Location</h3>
                <p>
                  Plot 42, Aguiyi Ironsi Street,
                  <br />
                  Maitama, Abuja, FCT, Nigeria.
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">✉</div>
              <div>
                <h3>Email Address</h3>
                <a href="mailto:registrar@zumacrest.edu.ng">
                  registrar@zumacrest.edu.ng
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">🕒</div>
              <div>
                <h3>Office Hours</h3>
                <p>
                  Monday – Friday
                  <br />
                  Contact the school for office hours.
                </p>
              </div>
            </div>

            <div className="contact-note">
              <h3>Zuma Crest Academy</h3>
              <p>
                Building confidence, knowledge and character for a
                brighter future.
              </p>
            </div>
          </div>

          {/* CONTACT FORM */}
          <div className="contact-form-container">
            <h2>Send Us a Message</h2>
            <p>Complete the form below to contact our school.</p>

            <form onSubmit={handleSubmit}>
              <div className="contact-form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What is your enquiry about?"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* LOCATION MAP */}
      <section className="contact-map-section">
        <div>
          <span>FIND US</span>
          <h2>Visit Our School</h2>
          <p>
            We look forward to welcoming you to Zuma Crest Academy,
            Maitama, Abuja.
          </p>
        </div>

        <iframe
          title="Zuma Crest Academy Location"
          src="https://www.google.com/maps?q=Aguiyi%20Ironsi%20Street%2C%20Maitama%2C%20Abuja&output=embed"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  );
}

export default Contact;