"use client";

import { useRef, useState } from "react";
import { ArrowRight, Mail, X } from "lucide-react";
import s from "./WorksheetPreview.module.css";

const reviewTips = {
  "Doctors and hospitals": "Call your doctor’s office and your plan to confirm the exact location is in network.",
  "Prescription costs": "Check your plan’s drug list for your prescriptions and compare costs at your preferred pharmacy.",
  "Monthly and out-of-pocket costs": "Compare the monthly premium and what you would pay for the visits you use most.",
  "General review": "Gather your plan documents and mark any changes you want to ask your plan about.",
};

const comparisonTips = {
  "Premiums and out-of-pocket costs": "Use the same months and expected visits for all three plans. Add premiums and what you expect to pay for care, then compare the totals.",
  "Doctors and hospitals": "Check each plan’s network for the exact offices and hospitals you use. Record who confirmed each location and when.",
  "Prescription costs": "Compare the same medications, quantities and pharmacy for each plan. Keep drug costs separate from premiums.",
  "Extra benefits": "List the benefits you would use. Compare each plan’s limits and which providers you can visit.",
};

const providerTips = {
  "Primary care doctors": "Call the office at the address you use. Ask about your exact coverage and whether the doctor is accepting patients under it.",
  "Specialists": "Confirm the specialist’s office location. Ask your plan whether you need a referral or prior authorization for the visit.",
  "Hospitals": "Check the exact hospital campus with your plan. Ask separately about the doctors who would treat you there.",
  "Other clinics and facilities": "Check the location where you’ll receive care, even if you’ve already checked another branch of the same clinic.",
};

const providerScenarios = {
  "Checking my current coverage": "Use the coverage details on your current card. Record the date and who confirmed each answer.",
  "Considering a different plan": "Use a separate sheet for each plan. Give the office and the plan the same plan name, ID, year and provider address.",
  "I’ve received conflicting answers": "Write down both answers. Ask your plan for written confirmation or a reference number and mark the question unresolved until you hear back.",
};

const resources = {
  checklist: {
    id: "plan-review-checklist",
    label: "OEP PLAN REVIEW",
    action: "Start My Plan Review",
    question: "What would you like to review?",
    title: "Checklist",
    tips: reviewTips,
  },
  comparison: {
    id: "plan-comparison-worksheet",
    label: "OEP PLAN COMPARISON",
    action: "Start My Plan Comparison",
    question: "What would you like to compare?",
    title: "Worksheet",
    tips: comparisonTips,
  },
  provider: {
    id: "provider-verification-sheet",
    label: "OEP PROVIDER CHECK",
    action: "Start My Provider Check",
    question: "What would you like to verify?",
    title: "Provider Sheet",
    tips: providerTips,
  },
};

export default function WorksheetPreview({ resource }: { resource: keyof typeof resources }) {
  const { id, label, action, question, title, tips } = resources[resource];
  const isComparison = resource === "comparison";
  const isProvider = resource === "provider";
  const [providerTip, setProviderTip] = useState("");
  const noun = title.toLowerCase();
  const [satisfaction, setSatisfaction] = useState("");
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

  function reset() {
    dialog.current?.querySelectorAll("form").forEach(form => form.reset());
    setStep(1);
    setTopics([]);
    setSatisfaction("");
    setProviderTip("");
    setName("");
    setCallback(false);
    setRequested(false);
  }

  return <div id={id} className={s.start}>
    <button className={s.action} onClick={() => dialog.current?.showModal()}>
      {action} <ArrowRight size={18} aria-hidden />
    </button>
    <dialog ref={dialog} aria-labelledby={id + "-title"} className={s.panel + " ph-no-capture"} data-private=""
      onClose={reset}>
      <div>
        <div className={s.top}>
          <strong>{label} · {step < 3 ? "STEP " + step + " OF 2" : "PREVIEW"}</strong>
          <button aria-label="Close review" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <h2 tabIndex={-1} id={id + "-title"}>{step === 1 ? question : step === 2 ? `Where should we send your ${noun}?` : `Your ${noun} is ready`}</h2>
        <div className={s.notice}>Demo only. Use sample details. No emails or calls will be sent.</div>
        <form autoComplete="off" onSubmit={e => {
          e.preventDefault();
          go(step === 1 ? 2 : 3);
        }} hidden={step === 3}>
          <fieldset hidden={step !== 1} disabled={step !== 1}>
            <label>What coverage do you have now?
              <select required defaultValue="">
                <option value="" disabled>Select coverage</option>
                <option>Medicare Advantage</option><option>Original Medicare</option><option>Not sure</option>
              </select>
            </label>
            {isComparison && <label>How satisfied are you with your current coverage?
              <select required value={satisfaction} onChange={e => setSatisfaction(e.target.value)}>
                <option value="" disabled>Choose an answer</option>
                <option value="happy">Satisfied</option>
                <option value="mixed">Somewhat satisfied</option>
                <option value="unhappy">Dissatisfied</option>
                <option value="unsure">Not sure yet</option>
              </select>
            </label>}
            {isProvider && <label>Why are you checking your providers?
              <select required value={providerTip} onChange={e => setProviderTip(e.target.value)}>
                <option value="" disabled>Choose an answer</option>
                {Object.entries(providerScenarios).map(([reason, tip]) =>
                  <option key={reason} value={tip}>{reason}</option>)}
              </select>
            </label>}
            <fieldset>
              <legend>{isProvider ? "Which providers?" : "What matters most?"} Select all that apply.</legend>
              {Object.keys(tips).map((topic, index) => <label className={s.choice} key={topic}>
                <input type="checkbox" name="topic" value={topic} required={!topics.length && index === 0}
                  onChange={e => setTopics(e.target.checked ? [...topics, topic] : topics.filter(t => t !== topic))} />{topic}
              </label>)}
            </fieldset>
            <label>ZIP code<input required inputMode="numeric" pattern="[0-9]{5}" maxLength={5} placeholder="5 digits" /></label>
          </fieldset>
          <fieldset hidden={step !== 2} disabled={step !== 2}>
            <p>We’ll include tips about {topics.join(", ").toLowerCase()} in your email.</p>
            <label>First name<input required pattern=".*\S.*" maxLength={50} value={name} onChange={e => setName(e.target.value)} placeholder="Alex" /></label>
            <label>Email address<input type="email" required placeholder="alex@example.com" /></label>
            <label className={s.choice}><input type="checkbox" />I’d also like Medicare tips and reminders by email. (Optional)</label>
          </fieldset>
          <div className={s.row}>
            {step === 2 && <button type="button" onClick={() => go(1)}>Back</button>}
            <button className={s.action}>{step === 1 ? "Continue" : "Email My " + title} <ArrowRight size={18} aria-hidden /></button>
          </div>
        </form>
        {step === 3 && <>
          <div className={s.email}>
            <strong><Mail size={18} aria-hidden /> Sample email</strong>
            <p>Hi {name.trim()}, {isProvider
              ? "use one sheet for each provider and location you want to check."
              : isComparison
              ? "put your current coverage in column A and up to two alternatives in columns B and C."
              : "here’s where to start your plan review."}</p>
            {isProvider && <p>{providerTip}</p>}
            {isComparison && <p>{satisfaction === "happy"
              ? "Start with what works well today. Check whether each alternative keeps those features."
              : satisfaction === "unsure"
                ? "Mark anything you haven’t confirmed as “Not checked” and list the questions you still have."
                : "Write down what you’d like to improve first. Check that each alternative addresses it before comparing the rest."}</p>}
            {Object.entries(tips).filter(([topic]) => topics.includes(topic)).map(([topic, tip]) => <p key={topic}>{tip}</p>)}
            <a href={`/medicarefaq-ma-oep-${id}.pdf`} target="_blank" rel="noopener noreferrer">Open my {noun} (PDF)</a>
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
