"use client"; // This form uses useState, so it runs in the browser.

import { useState } from "react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!name || !email || !message) {
      setError("Please fill in all three fields.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please write a valid email address.");
      return;
    }
    const saved = { name, email, message, date: new Date().toISOString() };
    const old = JSON.parse(localStorage.getItem("messages") || "[]");
    old.push(saved);
    localStorage.setItem("messages", JSON.stringify(old));
    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <>
        <h1>Thank you, {name}!</h1>
        <p>Your message is saved. I will get back to you soon.</p>
      </>
    );
  }

  return (
    <>
      <h1>Contact me</h1>
      <p>Send me a message — I would love to hear from you.</p>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Your name
          <input value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Your email
          <input value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Your message
          <textarea value={message} onChange={(event) => setMessage(event.target.value)} />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="button">
          Send message
        </button>
      </form>
    </>
  );
}
