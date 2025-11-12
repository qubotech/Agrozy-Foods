import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_7ckc3fo",   // 🔹 your EmailJS Service ID
        "template_jl3h1ek",  // 🔹 your Template ID
        form.current,
        "UhtMC6OXs8sPzWS0s"  // 🔹 your Public Key
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          alert("❌ Failed to send message: " + error.text);
        }
      );
  };

  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p className="contact-subtext">
        We’d love to hear from you! Fill out the form below or reach us through
        our social links.
      </p>

      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <input type="text" name="user_name" placeholder="Your Name" required />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
        />
        <textarea name="message" placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>

      <div className="contact-details">
        <h2>Get in Touch</h2>
        <p><strong>Phone:</strong> +91 8754850821</p>
        <p><strong>Email:</strong> agrozyfoods@gmail.com</p>
        <p><strong>Address:</strong> Coimbatore, Tamil Nadu</p>
      </div>

      <div className="social-links">
        <a
          href="https://wa.me/+918754850821"
          target="_blank"
          rel="noreferrer"
          className="whatsapp"
        >
          WhatsApp
        </a>
        <a
          href="https://www.instagram.com/agrozy?igsh=b3B4bG11cnBvZXVi"
          target="_blank"
          rel="noreferrer"
          className="instagram"
        >
          Instagram
        </a>
      </div>
    </div>
  );
}

export default Contact;
