import { createElement, useRef, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  CodeXml,
  Link2,
  Mail,
  MessageCircle,
} from "lucide-react";
import { motion as Motion, useReducedMotion } from "framer-motion";
import Reveal from "../components/ui/Reveal.jsx";
import DownloadCV from "../components/ui/DownloadCV.jsx";
import { profile } from "../data/profile.js";

const socialLinks = [
  {
    label: "Email",
    href: profile.contact.email && `mailto:${profile.contact.email}`,
    icon: Mail,
  },
  { label: "GitHub", href: profile.contact.github, icon: CodeXml },
  { label: "LinkedIn", href: profile.contact.linkedIn, icon: Link2 },
  {
    label: "WhatsApp",
    href: profile.contact.whatsapp && `https://wa.me/${profile.contact.whatsapp}`,
    icon: MessageCircle,
  },
].filter((link) => link.href);

const initialValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FieldError({ id, children }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.span
      className="form-error"
      id={id}
      initial={shouldReduceMotion ? false : { opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
    >
      {children}
    </Motion.span>
  );
}

function validate(values) {
  const errors = {};

  Object.entries(values).forEach(([field, value]) => {
    if (!value.trim()) errors[field] = "This field is required.";
  });

  if (values.email.trim() && !emailPattern.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  return errors;
}

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitLockRef = useRef(false);
  const fieldInitial = shouldReduceMotion ? false : { opacity: 0, y: 8 };
  const fieldTransition = (delay) => ({
    duration: shouldReduceMotion ? 0 : 0.35,
    delay: shouldReduceMotion ? 0 : delay,
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (submitLockRef.current) return;

    const nextErrors = validate(values);
    setErrors(nextErrors);
    setStatus(null);
    const firstInvalidField = Object.keys(nextErrors)[0];
    if (firstInvalidField) {
      document.getElementById(`contact-${firstInvalidField}`)?.focus();
      return;
    }

    const phone = profile.contact.whatsapp;
    if (!phone || !/^\d+$/.test(phone)) {
      setStatus({
        type: "error",
        message: "WhatsApp contact is unavailable. Please use one of the verified contact links.",
      });
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    const message = [
      "Hello, I would like to get in touch.",
      "",
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Subject: ${values.subject.trim()}`,
      "",
      "Message:",
      values.message.trim(),
    ].join("\n");
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    let handoffSucceeded = false;

    try {
      const whatsappWindow = window.open(whatsappUrl, "_blank");
      if (whatsappWindow) {
        whatsappWindow.opener = null;
        handoffSucceeded = true;
      }
    } catch {
      handoffSucceeded = false;
    }

    window.requestAnimationFrame(() => {
      setIsSubmitting(false);
      setStatus(
        handoffSucceeded
          ? {
              type: "success",
              message:
                "WhatsApp opened in a new tab. Review your message there and press Send when you're ready.",
            }
          : {
              type: "error",
              message:
                "Your browser blocked the WhatsApp tab. Allow pop-ups and submit again; your entries are still here.",
            },
      );
      submitLockRef.current = false;
    });
  };

  return (
    <section className="section-shell contact-section" id="contact">
      <Reveal>
        <p className="eyebrow"><span>05</span> / CONTACT</p>
        <div className="contact-heading-row">
          <h2 className="contact-title">
            {profile.contact.headingLines[0]}
            <br />
            <em>{profile.contact.headingLines[1]}</em>
          </h2>
          <span className="contact-mark" aria-hidden="true">✳</span>
        </div>
        <p className="contact-copy">{profile.contact.introduction}</p>
      </Reveal>

      <div className="contact-main">
        <Reveal className="contact-form-reveal" delay={0.08}>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form-grid">
              <Motion.div
                className="form-field"
                initial={fieldInitial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={fieldTransition(0)}
              >
                <label htmlFor="contact-name">Name</label>
                <input
                  autoComplete="name"
                  disabled={isSubmitting}
                  id="contact-name"
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                />
                {errors.name && (
                  <FieldError id="contact-name-error">
                    {errors.name}
                  </FieldError>
                )}
              </Motion.div>

              <Motion.div
                className="form-field"
                initial={fieldInitial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={fieldTransition(0.06)}
              >
                <label htmlFor="contact-email">Email</label>
                <input
                  autoComplete="email"
                  disabled={isSubmitting}
                  id="contact-email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                />
                {errors.email && (
                  <FieldError id="contact-email-error">
                    {errors.email}
                  </FieldError>
                )}
              </Motion.div>

              <Motion.div
                className="form-field form-field-full"
                initial={fieldInitial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={fieldTransition(0.12)}
              >
                <label htmlFor="contact-subject">Subject</label>
                <input
                  disabled={isSubmitting}
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                />
                {errors.subject && (
                  <FieldError id="contact-subject-error">
                    {errors.subject}
                  </FieldError>
                )}
              </Motion.div>

              <Motion.div
                className="form-field form-field-full"
                initial={fieldInitial}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={fieldTransition(0.18)}
              >
                <label htmlFor="contact-message">Message</label>
                <textarea
                  disabled={isSubmitting}
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={values.message}
                  onChange={handleChange}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                />
                {errors.message && (
                  <FieldError id="contact-message-error">
                    {errors.message}
                  </FieldError>
                )}
              </Motion.div>
            </div>

            <div className="contact-form-actions">
              <button
                className="button button-primary contact-submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Preparing WhatsApp..." : "Continue with WhatsApp"}
                <MessageCircle size={16} aria-hidden="true" />
              </button>
              <p className="contact-form-note">
                Your message opens in WhatsApp for you to review and send.
              </p>
            </div>
            <Motion.p
              className={`form-status${status ? ` is-${status.type}` : ""}`}
              role={status?.type === "error" ? "alert" : "status"}
              aria-live="polite"
              initial={false}
              animate={{ opacity: status ? 1 : 0, y: status ? 0 : 4 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            >
              {status?.message ?? ""}
            </Motion.p>
          </form>
        </Reveal>

        <Reveal className="contact-aside" delay={0.14}>
          <p className="eyebrow">ALTERNATIVE CONTACT</p>
          <div className="contact-actions">
            {socialLinks.map(({ label, href, icon }) => (
              <a
                className="contact-link"
                href={href}
                key={label}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noreferrer"}
              >
                {createElement(icon, { size: 17, "aria-hidden": true })}
                {label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
            <DownloadCV className="contact-download" />
          </div>
          <p className="contact-signoff">
            Thank you for stopping by <ArrowDownToLine size={15} aria-hidden="true" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
