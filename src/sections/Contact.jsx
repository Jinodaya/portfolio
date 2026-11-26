import React, { useState } from "react";
import { FaGithub, FaLinkedinIn, FaEnvelope, FaPaperPlane } from "react-icons/fa";

const receiver = "jinodaya25@gmail.com";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setStatus("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${receiver}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio message from ${name}`,
          _captcha: "false"
        })
      });

      const result = await response.json();
      if (response.ok && result.success === "true") {
        setStatus("Your message has been sent successfully!");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("Unable to send right now. Please try again or email me directly.");
      }
    } catch {
      setStatus("Network error. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="section-content contact-content">
        <p className="eyebrow">CONTACT</p>
        <h2 className="section-title">Get in <span>Touch</span></h2>
        <div className="contact-grid">
          <div className="contact-details">
            <a className="contact-item" href={`mailto:${receiver}`}>
              <span className="contact-icon"><FaEnvelope /></span>
              <span><small>Email</small><strong>{receiver}</strong></span>
            </a>
            <div className="social-row">
              <a href="https://github.com/Jinodaya" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a>
              <a href="https://www.linkedin.com/in/jinodayadevi25" target="_blank" rel="noreferrer"><FaLinkedinIn /> LinkedIn</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>Name
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" required />
            </label>
            <label>Email
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Your email address" required />
            </label>
            <label>Message
              <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Write your message..." rows={5} required />
            </label>
            <button className="primary-btn send-btn" type="submit" disabled={sending}>
              {sending ? "Sending..." : "Send Message"} <FaPaperPlane />
            </button>
            {status && <p className="form-status" role="status">{status}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}
