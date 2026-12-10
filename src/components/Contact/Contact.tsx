"use client";

import { useState, type FormEvent } from "react";
import { profile as defaultProfile, type ProfileData } from "@/data/portfolio";
import { submitContactMessageAction } from "@/app/actions/portfolio-actions";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "@/components/shared/Icons";
import "./Contact.css";

interface ContactProps {
  profile?: ProfileData;
}

export const Contact = ({ profile = defaultProfile }: ContactProps) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    setError("");
    setSubmitting(true);
    const result = await submitContactMessageAction({
      name,
      email,
      subject,
      message,
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? "Failed to send message.");
      return;
    }
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    subject || `Portfolio Inquiry from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `${message}\n\n— ${name}${email ? ` (${email})` : ""}`
  )}`;

  return (
    <div className="page-shell contact-page">
      <div className="section-header">
        <h1 className="section-title">Get In Touch</h1>
        <p className="section-subtitle">
          Have a project, role, or AI engineering collaboration in mind? Send a
          message or reach out directly.
        </p>
      </div>

      <div className="contact-grid">
        <aside className="contact-info">
          <div className="contact-card cosmic-card">
            <span className="contact-card__eyebrow">Direct Contact</span>
            <p className="contact-card__value">{profile.email}</p>
            <p className="contact-card__phone">
              <PhoneIcon size={15} />
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              <span>· {profile.location}</span>
            </p>
            <div className="contact-card__actions">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="contact-copy-btn"
              >
                {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                {copied ? "Copied!" : "Copy Email"}
              </button>
              <a href={`mailto:${profile.email}`} className="contact-mail-link">
                <MailIcon size={16} />
                Open Mail App
              </a>
            </div>
          </div>

          <div className="contact-card cosmic-card">
            <span className="contact-card__eyebrow">Social Profiles</span>
            <div className="contact-social-list">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-item"
              >
                <GitHubIcon size={20} />
                <div>
                  <strong>GitHub</strong>
                  <span>Code repositories &amp; open-source work</span>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-social-item"
              >
                <LinkedInIcon size={20} />
                <div>
                  <strong>LinkedIn</strong>
                  <span>Professional background &amp; updates</span>
                </div>
              </a>
            </div>
          </div>
        </aside>

        <section
          className="contact-form-wrap cosmic-card"
          aria-label="Message form"
        >
          {submitted ? (
            <div className="contact-success">
              <div className="contact-success__icon">
                <CheckIcon size={28} />
              </div>
              <h2>Message Saved &amp; Sent!</h2>
              <p>
                Thanks, <strong>{name}</strong>. Your message has been saved to
                the portfolio dashboard inbox, and you can also send it directly
                via your email client.
              </p>
              <div className="contact-success__actions">
                <a href={mailtoHref} className="gradient-btn">
                  <MailIcon size={16} />
                  Send via Email Client
                </a>
                <button
                  type="button"
                  className="black-btn"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setSubject("");
                    setMessage("");
                  }}
                >
                  Write Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="form-row">
                <label className="form-field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Mostafa..."
                    required
                  />
                </label>

                <label className="form-field">
                  <span>Your Email</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </label>
              </div>

              <label className="form-field">
                <span>Subject</span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI Project / Full-Stack Opportunity"
                />
              </label>

              <label className="form-field">
                <span>Message</span>
                <textarea
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project, timeline, or role..."
                  required
                />
              </label>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="gradient-btn contact-submit"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};
