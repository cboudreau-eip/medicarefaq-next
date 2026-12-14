import Link from "next/link";
import { OepAgentHelp } from "./OepPlanCtas";
import styles from "./OepRulesArticle.module.css";
import leavingStyles from "./OepLeavingPreview.module.css";

export const OEP_LEAVING_SLUG = "switching-from-medicare-advantage-to-original-medicare-what-you-need-to-know";
export const oepLeavingTitle = "Switching From Medicare Advantage to Original Medicare: Plan the Transition";
export const oepLeavingDescription = "Review enrollment timing, drug coverage, Medigap eligibility, and confirmation steps before switching from Medicare Advantage back to Original Medicare.";

const faqs = [
  ["Do I have to sign up for Parts A and B again?", "You already have Part A and Part B while enrolled in Medicare Advantage. Leaving the plan changes how you receive those benefits. If you disenroll without choosing another Medicare Advantage plan, you return to Original Medicare when the change takes effect. Confirm your coverage record and effective date with Medicare."],
  ["Will a Medigap application cancel my Medicare Advantage plan?", "Do not treat a Medigap application as a request to leave Medicare Advantage. Confirm the separate disenrollment or drug-plan enrollment process, and coordinate the Medigap effective date with the return to Original Medicare."],
  ["Can I keep my Medicare Advantage drug coverage after leaving?", "Drug coverage included in that Medicare Advantage plan ends with your enrollment in the plan. Arrange separate Part D coverage or verify other creditable drug coverage before the change. A current Medigap policy does not replace Part D."],
  ["What if my Medigap application is not approved?", "Do not assume that a pending application will be accepted. Clarify your rights and application status, then reassess the costs of Original Medicare without that policy before submitting a change. If a change is already pending, contact Medicare and the insurers promptly; another enrollment opportunity is not guaranteed."],
];

export default function OepLeavingPreview() {
  return <article className={`${styles.page} ${leavingStyles.article}`}>

    <header className={styles.hero}><div className={styles.container}>
      <Link href="/medicare-advantage-open-enrollment-resources/">← OEP 2027 Resource Center</Link>
      <p className={styles.eyebrow}>PLAN YOUR COVERAGE TRANSITION</p>
      <h1>{oepLeavingTitle}</h1>
      <p>Check your enrollment window, drug coverage, and Medigap options before submitting a change—not after your current plan ends.</p>
      <p className={styles.byline}>Original article by David Haass</p>
    </div></header>
    <div className={styles.container}>
      <aside className={styles.answer} aria-label="Quick answer"><h2>Start with a coverage plan, not a cancellation</h2><p>Returning to Original Medicare involves separate decisions about medical costs, prescriptions, and any supplemental coverage. Resolve those decisions and coordinate start dates before submitting your change. <strong>Permission to leave Medicare Advantage does not automatically mean an insurer must accept you for Medigap.</strong></p>
        <OepAgentHelp pageSection="blog_post" />
      </aside>
      <nav className={styles.contents} aria-label="In this guide"><strong>In this guide</strong><a href="#what-changes">What changes</a><a href="#when-to-switch">When you can switch</a><a href="#medigap-first">Medigap access</a><a href="#drug-coverage">Prescriptions</a><a href="#readiness">Readiness checklist</a><a href="#submit-change">Submitting your change</a><a href="#faqs">FAQs</a></nav>

      <section id="what-changes"><h2>What changes—and what stays the same?</h2><p>You already have Medicare Part A and Part B while enrolled in Medicare Advantage. Returning to Original Medicare changes how you receive those benefits; it is not a new application for Medicare. Once your disenrollment takes effect, Original Medicare covers you if you have not elected another Medicare Advantage plan. <a href="https://secure.ssa.gov/poms.nsf/lnx/0600208069">Social Security’s disenrollment guidance explains this transition.</a></p>
        <div className={styles.tableWrap}><table><caption>Decisions to make before returning to Original Medicare</caption><thead><tr><th scope="col">Coverage</th><th scope="col">What to check</th></tr></thead><tbody>
          <tr><td>Doctors and hospitals</td><td>Confirm each provider accepts Medicare and can see you. Original Medicare generally lets you use Medicare-accepting providers nationwide.</td></tr>
          <tr><td>Medical expenses</td><td>Original Medicare has no annual out-of-pocket limit for Part A and Part B services. Evaluate supplemental coverage and your potential share of costs.</td></tr>
          <tr><td>Prescriptions</td><td>Plan separately for Part D or other creditable drug coverage. Original Medicare does not replace an MA plan’s prescription benefit.</td></tr>
          <tr><td>Extra benefits</td><td>Check how you will handle benefits such as routine dental, vision, or hearing services that your MA plan may include.</td></tr>
        </tbody></table></div><p><a href="https://www.medicare.gov/basics/get-started-with-medicare/get-more-coverage/your-coverage-options/compare-original-medicare-medicare-advantage">Compare the two coverage paths on Medicare.gov.</a></p>
      </section>

      <section id="when-to-switch"><h2>Confirm when you can leave your plan</h2><p>For most Medicare Advantage members, these are the main windows to investigate:</p><ul>
        <li><strong>MA Open Enrollment, January 1–March 31, 2027:</strong> Eligible current MA members can use this window for one change, including returning to Original Medicare and joining separate Part D coverage. The change generally starts the first of the month after the request is received.</li>
        <li><strong>Fall Annual Enrollment, October 15–December 7:</strong> A change generally starts January 1 of the following year.</li>
        <li><strong>A Special Enrollment Period:</strong> A qualifying circumstance may allow a change at another time. The permitted action and timing depend on the event.</li>
      </ul><p><a href="https://www.medicare.gov/sign-up-change-plans/joining-a-health-or-drug-plan">Medicare lists the enrollment windows and effective dates.</a> Our <Link href="/faqs/medicare-advantage-open-enrollment-period/">2027 MA OEP guide</Link> explains eligibility and the one-change rule in more detail.</p><p>Special plan types can have different rules. For example, Medicare Medical Savings Account plans have different disenrollment restrictions; verify your plan type before relying on the January–March window. <a href="https://secure.ssa.gov/poms.nsf/lnx/0600208069">See the MSA exception.</a></p></section>

      <section id="medigap-first"><h2>Resolve Medigap access before relying on it</h2><p>If your decision depends on a Medicare Supplement policy, find out whether you can obtain it and what it will cost before submitting the MA change. Outside a protected enrollment opportunity, medical underwriting may apply. Do not budget as though a pending application is approved.</p><p>Your six-month Medigap Open Enrollment Period, certain guaranteed-issue situations, first-year trial rights, or state protections may affect your options. These protections have conditions; simply leaving MA during OEP does not create a universal Medigap right. <a href="https://www.medicare.gov/health-drug-plans/medigap/ready-to-buy/when">Check when you can buy Medigap</a> and <a href="https://www.medicare.gov/health-drug-plans/medigap/basics/how-medigap-works">Medicare’s trial-right guidance</a>.</p>
        <aside className={styles.warning}><h3>Coordinate the application and start date</h3><p>You can apply for Medigap before MA coverage ends when you plan to return to Original Medicare. Tell the insurer you are leaving MA and request a start date that aligns with the transition. Medigap does not pay your Medicare Advantage cost sharing. Obtain written acceptance and effective-date information rather than relying only on a quote. <a href="https://www.medicare.gov/publications/02110-medigap-guide-health-insurance.pdf">Medicare’s Medigap guide explains applying before the switch.</a></p></aside>
      </section>

      <section id="drug-coverage"><h2>Arrange prescription coverage as part of the change</h2><p>If your MA plan includes drug coverage, that benefit ends when you leave the plan. Review a stand-alone Part D plan unless you have other creditable prescription coverage. Compare your actual medications, doses, pharmacy, coverage restrictions, and estimated annual costs with <a href="https://www.medicare.gov/plan-compare/">Medicare Plan Compare</a>.</p><p>An eligible MA member returning to Original Medicare during MA OEP can join a stand-alone drug plan. This is different from someone already on Original Medicare seeking to switch only Part D plans; MA OEP does not give that person a general Part D switching window.</p><p>After your initial Part D enrollment period, going 63 consecutive days or more without Medicare drug coverage or other creditable coverage may lead to a late enrollment penalty. <strong>This is not a 63-day enrollment extension.</strong> Confirm your actual enrollment deadline and avoid a gap. If you have employer, retiree, union, or other coverage, check its coordination rules before changing it. <a href="https://www.medicare.gov/health-drug-plans/part-d/basics/creditable-coverage">Learn about creditable drug coverage.</a></p></section>

      <section id="readiness"><h2>Use this readiness check before submitting</h2>
        <aside className={styles.kit}><h3>Keep your coverage decisions in one place</h3><p>Use the OEP checklist to record what you have confirmed and what still needs an answer. The worksheet is a planning tool, not an enrollment application.</p><div><a href="/medicarefaq-ma-oep-plan-review-checklist.pdf" target="_blank" rel="noopener noreferrer">Open Plan Review Checklist (PDF)</a><Link href="/medicare-advantage-open-enrollment-resources/#plan-review-kit">Explore the complete kit →</Link></div></aside>
        <div className={styles.tableWrap}><table><caption>Your transition readiness record</caption><thead><tr><th scope="col">Decision</th><th scope="col">Evidence to keep</th></tr></thead><tbody>
          <tr><td>Enrollment eligibility</td><td>Applicable enrollment period, deadline, and any supporting notice.</td></tr>
          <tr><td>Medical coverage and costs</td><td>Provider checks and an estimate of premiums, deductibles, coinsurance, and noncovered expenses.</td></tr>
          <tr><td>Supplemental coverage</td><td>Medigap acceptance and start date, another confirmed supplement, or a deliberate decision to proceed without one after reviewing the costs.</td></tr>
          <tr><td>Drug coverage</td><td>Selected Part D plan and intended start date, or evidence of other creditable coverage.</td></tr>
          <tr><td>Requested dates</td><td>MA end date and intended Original Medicare, Part D, and Medigap start dates.</td></tr>
          <tr><td>Confirmation after submission</td><td>Reference numbers and written notices. Mark each item pending until confirmed.</td></tr>
        </tbody></table></div><p>This is a readiness check, not a universal order for filing forms. Your plan type, enrollment opportunity, and supplemental coverage affect the administrative steps.</p>
      </section>

      <section id="submit-change"><h2>Submit the coordinated change and verify it</h2><p>For a typical MA HMO or PPO transition to Original Medicare with Part D, joining the stand-alone drug plan during a valid enrollment period generally ends the MA enrollment automatically when the new drug coverage begins. Do not submit duplicate cancellation requests without checking what is needed. If you are returning without a drug plan, contact Medicare or your plan for the appropriate disenrollment process. Special plan types can work differently. <a href="https://www.medicare.gov/publications/12026-understanding-medicare-advantage-plans.pdf">Medicare explains returning to Original Medicare</a>.</p><p>Keep the enrollment confirmation, confirm all effective dates, and follow the current plan’s coverage rules until the transition takes effect. Tell your providers and pharmacy about the change and which cards to use. If a confirmation is missing or dates conflict, contact the plans and Medicare promptly. <a href="https://www.medicare.gov/health-drug-plans/part-d/basics/choose-coverage/switch-drop-rejoin">Medicare describes drug-plan confirmation and coverage changes.</a></p>
        <aside className={styles.answer}><h3>Fictional example: a March 1 transition</h3><p>Jordan is an eligible MA-PD member considering a February 2027 OEP request. Before submitting it, Jordan checks Medigap acceptance and asks about a March 1 start date, selects Part D coverage, and verifies providers. After the request is received in February, Jordan checks for confirmation that the MA plan ends February 28 and replacement coverage starts March 1. If dates or acceptance remain unresolved, Jordan seeks clarification rather than assuming coverage is in place.</p></aside>
      </section>

      <section id="costs"><h2>Compare the whole cost of the new coverage</h2><p>Include your Part B premium, any Part A premium you owe, the Medigap premium if applicable, Part D premiums and drug costs, medical cost sharing, and services not covered by the new arrangement. Original Medicare generally leaves you with a share of covered expenses and has no yearly medical out-of-pocket cap. Supplemental coverage may reduce that exposure, but its benefits and premiums vary. <a href="https://www.medicare.gov/basics/get-started-with-medicare/medicare-basics/what-does-medicare-cost">Review Medicare’s cost guidance</a>.</p><p>Use figures for the coverage year and your own quotes. A lower premium alone does not establish that switching will save you money.</p></section>
      <section id="faqs"><h2>Questions about leaving Medicare Advantage</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}<p>For help confirming your enrollment options, call <a href="tel:18006334227">1-800-MEDICARE (1-800-633-4227)</a> or contact your <a href="https://www.shiphelp.org/">State Health Insurance Assistance Program</a> for free, independent counseling.</p><p className={styles.sourceNote}>Review the companion <Link href="/faqs/switch-medicare-advantage-to-medicare-supplement/">Medigap eligibility and protections guide</Link> before relying on supplemental coverage.</p></section>
    </div>
  </article>;
}
