import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, LoaderCircle } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "";
export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState({ kind: "idle", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    setStatus({ kind: "loading", message: "Sending your enquiry..." });
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.message || "Unable to submit your enquiry.");
      setStatus({
        kind: "success",
        message:
          "Thanks! Your enquiry has been received. Our team will get back to you.",
      });
      setForm({ name: "", email: "", company: "", service: "", message: "" });
    } catch (err) {
      setStatus({
        kind: "error",
        message:
          err.message || "Something went wrong. Please email us directly.",
      });
    }
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            value={form.name}
            onChange={update}
            minLength="2"
            maxLength="100"
            required
            placeholder="Your full name"
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={update}
            maxLength="254"
            required
            placeholder="you@company.com"
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          Company (optional)
          <input
            name="company"
            value={form.company}
            onChange={update}
            maxLength="120"
            placeholder="Company name"
          />
        </label>
        <label>
          What do you need?
          <select name="service" value={form.service} onChange={update}>
            <option value="">Select a service</option>
            {[
              "Web Development",
              "Mobile App Development",
              "SaaS Development",
              "Custom Software",
              "UI/UX Design",
              "IT Consulting",
              "Other",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <label>
        Project details
        <textarea
          name="message"
          value={form.message}
          onChange={update}
          minLength="10"
          maxLength="5000"
          required
          rows="4"
          placeholder="Tell us a little about your project..."
        />
      </label>
      <button
        className="btn btn-primary submit-btn"
        disabled={status.kind === "loading"}
      >
        {status.kind === "loading" ? (
          <LoaderCircle className="spin" />
        ) : (
          <Send size={17} />
        )}{" "}
        Send enquiry
      </button>
      {status.message && (
        <p className={`form-status ${status.kind}`}>
          {status.kind === "success" ? (
            <CheckCircle2 size={17} />
          ) : status.kind === "error" ? (
            <AlertCircle size={17} />
          ) : null}
          {status.message}
        </p>
      )}
    </form>
  );
}
