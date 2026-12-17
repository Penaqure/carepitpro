"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { enquiryServices } from "@/lib/content";
import { checkEnquiry, enquiryMessage, type Enquiry, type EnquiryErrors } from "@/lib/enquiry";
import { site, telLink, whatsappTo } from "@/lib/site";

/** The star is only for the eye. Screen readers get "required" from the input itself. */
const star = <span className="required" aria-hidden="true"> *</span>;

type Status = "idle" | "sending" | "sent" | "failed";

export default function EnquiryForm() {
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLHeadingElement>(null);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const [name, setName] = useState("");

  // Links such as /contact?service=ceramic choose the service in advance.
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get("service");
    const option = form.current?.querySelector<HTMLInputElement>(`input[name=service][value="${CSS.escape(wanted ?? "")}"]`);
    if (option) option.checked = true;
  }, []);
  useEffect(() => { if (status === "sent") thanks.current?.focus(); }, [status]);

  const showErrors = (found: EnquiryErrors) => {
    setErrors(found);
    const first = (["name", "phone", "email", "vehicle", "when", "service", "message"] as const).find((k) => found[k]);
    const target = first && form.current?.querySelector<HTMLElement>(`[name=${first}]`);
    if (target) {
      target.focus({ preventScroll: true });
      target.closest(".field")?.scrollIntoView({ block: "center" }); // keeps the label clear of the fixed header
    }
  };

  /** Opens WhatsApp with the form's answers filled in. WhatsApp shares the phone number, so it can stay empty here. */
  function sendOnWhatsApp() {
    if (!form.current) return;
    const { data, errors: found } = checkEnquiry(Object.fromEntries(new FormData(form.current)));
    if (!data.phone) delete found.phone;
    showErrors(found);
    if (!Object.keys(found).length) window.open(whatsappTo(enquiryMessage(data)), "_blank", "noopener");
  }

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const values = Object.fromEntries(new FormData(e.currentTarget));
    const { data, errors: found } = checkEnquiry(values);
    showErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending"); setProblem("");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const reply = await res.json().catch(() => ({}));
      if (res.ok) { setName(data.name.split(" ")[0]); setStatus("sent"); return; }
      if (reply.errors) showErrors(reply.errors);
      setProblem(reply.message || "The enquiry could not be sent. Try again in a few minutes.");
    } catch {
      setProblem("The enquiry could not be sent. Check your internet connection and try again.");
    }
    setStatus("failed");
  }

  if (status === "sent")
    return (
      <div className="form-sent">
        <span className="sent-bar" aria-hidden="true" />
        <h2 ref={thanks} tabIndex={-1}>Enquiry sent. Thank you, {name}.</h2>
        <p>We have your details and will get back to you.</p>
        <button className="button" onClick={() => setStatus("idle")}>Send another enquiry</button>
      </div>
    );

  const field = (key: keyof Enquiry, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <label htmlFor={key}>{label}{props.required && star}</label>
      <input id={key} name={key} aria-invalid={!!errors[key]} aria-describedby={errors[key] ? `${key}-error` : undefined} {...props} />
      {errors[key] && <p className="error" id={`${key}-error`}>{errors[key]}</p>}
    </div>
  );

  return (
    <form ref={form} className="form" onSubmit={send} noValidate>
      <p className="small wide form-note">Fields marked <span className="required">*</span> are required.</p>
      <fieldset className="field wide" aria-describedby={errors.service ? "service-error" : undefined}>
        <legend>What do you need help with?{star}</legend>
        <div className="choices">
          {enquiryServices.map((s) => (
            <label key={s.id}><input type="radio" name="service" value={s.id} required /><span>{s.name}</span></label>
          ))}
        </div>
        {errors.service && <p className="error" id="service-error">{errors.service}</p>}
      </fieldset>
      {field("name", "Your name", { autoComplete: "name", maxLength: 80, required: true })}
      {field("phone", "Phone number", { type: "tel", autoComplete: "tel", maxLength: 25, required: true })}
      {field("email", "Email (optional)", { type: "email", autoComplete: "email", maxLength: 120 })}
      {field("vehicle", "Car make, model and year (optional)", { maxLength: 80 })}
      <div className="wide">{field("when", "When would you like to visit? (optional)", { maxLength: 80, placeholder: "For example, Saturday morning" })}</div>
      <div className="field wide">
        <label htmlFor="message">Message (optional)</label>
        <textarea id="message" name="message" rows={4} maxLength={1500} />
      </div>
      <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="wide">
        <div className="form-actions">
          <button className="button" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send enquiry"}</button>
          {site.whatsapp && <button type="button" className="text-link link-button" onClick={sendOnWhatsApp}>Send on WhatsApp instead</button>}
        </div>
        <div role="alert">
          {problem && status === "failed" && (
            <p className="error form-problem">{problem}{" "}
              {telLink && <a href={telLink}>Call {site.phone}</a>}{telLink && site.whatsapp && " or "}
              {site.whatsapp && <button type="button" className="link-button" onClick={sendOnWhatsApp}>send it on WhatsApp</button>}
            </p>
          )}
        </div>
        <p className="small">We use these details only to reply to your enquiry. <Link href="/privacy">Read the privacy notice</Link></p>
      </div>
    </form>
  );
}
