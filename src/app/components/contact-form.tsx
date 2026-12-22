"use client";

import { useRef, useState, type FormEvent } from "react";
import { Icon } from "./solar-icon";

export function ContactForm() {
  const sending = useRef(false);
  const lastSent = useRef(0);
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error" | "wait">("idle");

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    if (Date.now() - lastSent.current < 100_000) {
      setStatus("wait");
      return;
    }

    const form = event.currentTarget;
    sending.current = true;
    setStatus("pending");

    try {
      // The browser SDK uses the existing EmailJS public integration.
      const { sendForm } = await import("@emailjs/browser");
      await sendForm("service_zgv953o", "template_gcnla4o", form, { publicKey: "jq2517wjjZvbkt2tD" });
      lastSent.current = Date.now();
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <>
      <noscript><style>{".contact-form { display: none !important }"}</style></noscript>
      <form className="contact-form" onSubmit={sendMessage} method="post">
        <div className="contact-fields">
          <label>Your name <input name="from_name" type="text" autoComplete="name" required maxLength={120} /></label>
          <label>Your email <input name="from_email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label>Message <textarea name="message" rows={3} required maxLength={3000} /></label>
        <button className="button button-dark" type="submit" disabled={status === "pending"}>
          {status === "pending" ? "Sending…" : "Send message"} <Icon name="external" />
        </button>
        <p className="form-status" role="status">
          {status === "success" && "Message sent."}
          {status === "error" && "Your message couldn’t be sent. Try again or use the email link."}
          {status === "wait" && "Please wait a moment before sending another message."}
        </p>
      </form>
    </>
  );
}
