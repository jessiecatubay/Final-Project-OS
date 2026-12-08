"use client";

import { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaTiktok,
  FaEnvelope,
} from "react-icons/fa";

const socials = [
  {
    name: "Facebook",
    handle: "itsmecracklings",
    icon: <FaFacebookF />,
    link: "https://www.facebook.com/itsmecracklings",
  },
  {
    name: "X",
    handle: "@CatubayJessie",
    icon: <FaTwitter />,
    link: "https://x.com/CatubayJessie",
  },
  {
    name: "Instagram",
    handle: "@itsmecracklings",
    icon: <FaInstagram />,
    link: "https://www.instagram.com/itsmecracklings/",
  },
  {
    name: "TikTok",
    handle: "@its_me_cracklings",
    icon: <FaTiktok />,
    link: "https://www.tiktok.com/@its_me_cracklings",
  },
  {
    name: "Email",
    handle: "catubayfrancis7@gmail.com",
    icon: <FaEnvelope />,
    link: "mailto:catubayfrancis7@gmail.com",
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

    window.location.href = `mailto:catubayfrancis7@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <section className="contact-page page-enter">
      <div className="contact-intro">
        <div>
          <span className="eyebrow">Start a conversation</span>
          <h1 className="page-title">Let&apos;s connect.</h1>
          <p className="page-intro">
            I&apos;d love to hear from you. Send a note or find me on one of my
            social channels.
          </p>
          <a className="contact-email" href="mailto:catubayfrancis7@gmail.com">
            <span aria-hidden="true">↗</span> catubayfrancis7@gmail.com
          </a>
        </div>
        <p className="contact-note">
          Have a question, an idea, or just want to say hello? My inbox is open.
        </p>
      </div>

      <div className="social-list" aria-label="Social profiles">
        {socials.map((social) => (
          <a
            className="social-link"
            href={social.link}
            key={social.name}
            target={social.link.startsWith("mailto:") ? undefined : "_blank"}
            rel={social.link.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          >
            <span className="social-name">
              <span className="social-icon" aria-hidden="true">{social.icon}</span>
              {social.name}
            </span>
            <span className="social-handle">{social.handle}</span>
          </a>
        ))}
      </div>

      <section className="contact-form-wrap" aria-labelledby="message-title">
        <h2 id="message-title">Or send a message</h2>
        <p>
          This opens your email app with the message ready to send. Your details
          aren&apos;t submitted to this website.
        </p>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" required />
          </label>
          <button className="button" type="submit">
            Prepare email <span className="button-arrow" aria-hidden="true">↗</span>
          </button>
          {submitted && (
            <p className="form-notice" role="status">
              Your email app should open with the message ready. Send it there to complete delivery.
            </p>
          )}
        </form>
      </section>

    </section>
  );
}
