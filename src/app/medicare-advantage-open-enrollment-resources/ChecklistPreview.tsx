"use client";

import { useRef, useState } from "react";
import { ArrowRight, Mail, X } from "lucide-react";
import s from "./ChecklistPreview.module.css";

const tips = {
  "Doctors and hospitals": "Call your doctor’s office and your plan to confirm the exact location is in network.",
  "Prescription costs": "Check your plan’s drug list for your prescriptions and compare costs at your preferred pharmacy.",
  "Monthly and out-of-pocket costs": "Compare the monthly premium and what you would pay for the visits you use most.",
  "General review": "Gather your plan documents and mark any changes you want to ask your plan about.",
};

export default function ChecklistPreview() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(1);
  const [topics, setTopics] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [callback, setCallback] = useState(false);
  const [requested, setRequested] = useState(false);

  function go(next: number) {
    setStep(next);
    requestAnimationFrame(() => {
      dialog.current?.querySelector("h2")?.focus();
      dialog.current?.scrollTo(0, 0);
    });
  }

  return <div id="plan-review-checklist" className={s.start}>
    <button className={s.action} onClick={() => dialog.current?.showModal()}>
      Start My Plan Review <ArrowRight size={18} aria-hidden />
    </button>
    <dialog ref={dialog} aria-labelledby="review-title" className={s.panel + " ph-no-capture"} data-private=""
      onClose={() => { dialog.current?.querySelectorAll("form").forEach(form => form.reset()); setStep(1); setTopics([]); setName(""); setCallback(false); setRequested(false); }}>
      <div>
        <div className={s.top}>
          <strong>OEP PLAN REVIEW · {step < 3 ? "STEP " + step + " OF 2" : "PREVIEW"}</strong>
          <button aria-label="Close review" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <h2 tabIndex={-1} id="review-title">{step === 1 ? "What would you like to review?" : step === 2 ? "Where should we send your checklist?" : "Your checklist is ready"}</h2>
        <div className={s.notice}>Demo only. Use sample details. No emails or calls will be sent.</div>
        <form autoComplete="off" onSubmit={e => {
          e.preventDefault();
          if (step === 1) {

            go(2);
          } else go(3);
        }} hidden={step === 3}>
          <fieldset hidden={step !== 1} disabled={step !== 1}>
            <label>What coverage do you have now?
              <select required defaultValue="">
                <option value="" disabled>Select coverage</option>
                <option>Medicare Advantage</option><option>Original Medicare</option><option>Not sure</option>
              </select>
            </label>
            <fieldset>
              <legend>What matters most? Select all that apply.</legend>
              {Object.keys(tips).map(topic => <label className={s.choice} key={topic}>
                <input type="checkbox" name="topic" value={topic} required={!topics.length && topic === Object.keys(tips)[0]}
                  onChange={e => setTopics(e.target.checked ? [...topics, topic] : topics.filter(t => t !== topic))} />{topic}
              </label>)}
            </fieldset>
            <label>ZIP code<input required inputMode="numeric" pattern="[0-9]{5}" maxLength={5} placeholder="5 digits" /></label>
          </fieldset>
          <fieldset hidden={step !== 2} disabled={step !== 2}>
            <p>Your checklist will include a starting point for {topics.join(", ").toLowerCase()}.</p>
            <label>First name<input required pattern=".*\S.*" maxLength={50} value={name} onChange={e => setName(e.target.value)} placeholder="Alex" /></label>
            <label>Email address<input type="email" required placeholder="alex@example.com" /></label>
            <label className={s.choice}><input type="checkbox" />I’d also like Medicare tips and reminders by email. (Optional)</label>
          </fieldset>
          <div className={s.row}>
            {step === 2 && <button type="button" onClick={() => go(1)}>Back</button>}
            <button className={s.action}>{step === 1 ? "Continue" : "Email My Checklist"} <ArrowRight size={18} aria-hidden /></button>
          </div>
        </form>
        {step === 3 && <>
          <div className={s.email}>
            <strong><Mail size={18} aria-hidden /> Sample email</strong>
            <p>Hi {name.trim()}, here’s where to start your plan review.</p>
            {topics.map(t => <p key={t}>{tips[t as keyof typeof tips]}</p>)}
            <a href="/medicarefaq-ma-oep-plan-review-checklist.pdf" target="_blank" rel="noopener noreferrer">Open my checklist (PDF)</a>
          </div>
          {requested ? <p role="status">Sample callback request complete. No call was scheduled.</p> :
            callback ? <form onSubmit={e => { e.preventDefault(); setRequested(true); }}>
              <label>Sample phone number<input type="tel" required pattern="[0-9]{10}" placeholder="2025550100" /></label>
              <button className={s.action}>Preview callback request</button>
            </form> : <button className={s.secondary} onClick={() => setCallback(true)}>Request a call about my coverage</button>}
          <button className={s.done} onClick={() => dialog.current?.close()}>Done</button>
        </>}
      </div>
    </dialog>
  </div>;
}
