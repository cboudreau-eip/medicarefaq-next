import Link from "next/link";
import { OepAgentHelp } from "./OepPlanCtas";
import ArticleGuideCta from "@/components/ArticleGuideCta";
import OepRecommendations from "./OepRecommendations";
import styles from "./OepRulesArticle.module.css";
import articleStyles from "./OepLeavingPreview.module.css";

export const OEP_MEDIGAP_SLUG = "switch-medicare-advantage-to-medicare-supplement";
export const oepMedigapTitle = "Switching From Medicare Advantage to Medigap: Eligibility and Protections";
export const oepMedigapDescription = "Check Medigap underwriting, trial rights, and enrollment protections before leaving Medicare Advantage. Confirm eligibility and coordinate coverage dates.";
const when = "https://www.medicare.gov/health-drug-plans/medigap/ready-to-buy/when";
const works = "https://www.medicare.gov/health-drug-plans/medigap/basics/how-medigap-works";
const law = "https://www.ssa.gov/OP_Home/ssact/title18/1882.htm";
const faqs = [
  ["Does MA Open Enrollment guarantee Medigap acceptance?", "No. Identify a separate Medigap protection or obtain an underwriting decision before relying on a policy. Permission to leave MA and acceptance for Medigap are different questions."],
  ["Can I get my old policy back?", "Possibly, under the first-time MA trial right described above. Ask the former insurer to confirm your eligibility and the policy’s availability. Having owned Medigap does not establish a permanent right to return."],
  ["Does guaranteed issue mean identical premiums?", "No. Protection against health-based pricing does not make all insurers’ prices identical. Request a written quote for the eligible policy and check the pricing method and available discounts."],
  ["What if I cannot find my coverage dates?", "Request enrollment and termination records from Medicare and the former insurers. Do not estimate a trial-right deadline from memory."],
];

export default function OepMedigapPreview() {
  return <article className={`${styles.page} ${articleStyles.article}`}>

    <header className={styles.hero}><div className={styles.container}>
      <Link href="/medicare-advantage-open-enrollment-resources/">← OEP 2027 Resource Center</Link>
      <p className={styles.eyebrow}>CHECK YOUR MEDIGAP OPTIONS BEFORE SWITCHING</p>
      <h1>{oepMedigapTitle}</h1><p>Confirm your enrollment protection, available policies, and application deadline before depending on Medicare Supplement coverage.</p>
      <p className={styles.byline}>Original article by David Haass</p>
    </div></header>
    <div className={styles.container}>
      <aside className={styles.answer}><h2>Two decisions, two sets of rules</h2><p>Your ability to leave Medicare Advantage does not automatically establish your ability to buy Medigap. Before submitting a change, answer both questions: <strong>When can my MA coverage end, and will the Medigap insurer accept me?</strong></p>
        <OepAgentHelp pageSection="faq_simple" />
      </aside>
      <nav className={styles.contents} aria-label="In this guide"><strong>In this guide</strong><a href="#enrollment">Enrollment periods</a><a href="#trial-rights">Trial rights</a><a href="#other-rights">Other protections</a><a href="#state-rules">State rules</a><a href="#underwriting">Underwriting</a><a href="#next-steps">Next steps</a><a href="#faqs">FAQs</a></nav>
      <section id="enrollment"><h2>Medigap Open Enrollment is a different window</h2><p>Your federal Medigap Open Enrollment Period lasts six months, beginning with the first month you are at least 65 and enrolled in Part B. It does not restart each January. Later acceptance may depend on another protection or medical underwriting. <a href={when}>Check Medicare’s eligibility guidance.</a></p>
        <div className={styles.tableWrap}><table><caption>Keep these enrollment questions separate</caption><thead><tr><th scope="col">Question</th><th scope="col">What to establish</th></tr></thead><tbody><tr><td>Can I leave Medicare Advantage?</td><td>Your MA enrollment opportunity and effective date. See our <Link href="/faqs/medicare-advantage-open-enrollment-period/">2027 MA Open Enrollment guide</Link>.</td></tr><tr><td>Can I buy Medigap?</td><td>Your initial window, trial right, other guaranteed-issue right, state protection, or underwriting decision.</td></tr></tbody></table></div>
        <p>Medigap supplements Original Medicare, not MA cost sharing. You can apply while preparing to leave MA, but coordinate the new policy’s start date. <a href={works}>Medicare explains how these coverages interact.</a></p>
      </section>
      <ArticleGuideCta path={`/faqs/${OEP_MEDIGAP_SLUG}/`} />
      <section id="trial-rights"><h2>The two federal trial rights are different</h2><p>One involves choosing MA when first eligible for Part A at 65. The other involves dropping Medigap to try MA for the first time. <a href={works}>Read Medicare’s trial-right explanation.</a></p>
        <div className={styles.tableWrap}><table><caption>Trial rights when returning to Original Medicare</caption><thead><tr><th scope="col">Situation</th><th scope="col">Policy protection</th><th scope="col">Records to gather</th></tr></thead><tbody>
          <tr><td>You joined MA when first eligible for Part A at 65 and leave within the first year.</td><td>Any Medigap policy sold in your state for which you are eligible, subject to the post-2020 restrictions below.</td><td>Part A eligibility date and MA start/end dates.</td></tr>
          <tr><td>You dropped Medigap to join MA for the first time and leave within 12 months.</td><td>Your previous policy if available from the same insurer; otherwise, a limited protected set—not every plan.</td><td>Old policy, termination record, first MA enrollment date, and former insurer’s availability response.</td></tr>
        </tbody></table></div>
        <p>For a qualifying voluntary trial-right switch, the application window generally opens 60 days before MA disenrollment takes effect and ends 63 days afterward. The first-year condition must also be met. <a href={law}>See section 1882(s)(3).</a> Request your actual calendar deadlines in writing.</p>
      </section>
      <section id="other-rights"><h2>Other events may create guaranteed-issue rights</h2><p>Examples include your MA plan leaving Medicare, ending service where you live, or your move outside its service area. Certain plan violations or misrepresentations can also qualify. A change you dislike is not proof of a protected event. <a href={when}>Use Medicare’s situation-specific questions</a> and retain the relevant notice.</p>
        <aside className={styles.warning}><h3>Which policies are protected?</h3><p>For common limited-plan guaranteed-issue situations, the protected set generally includes A, B, C, F, K, and L for people eligible for Medicare before 2020. For those newly eligible from January 1, 2020, D and G replace C and F. Plan N is not automatically included in this limited set. Other protections may offer broader choices. The <a href="https://www.tdi.texas.gov/pubs/consumer/medsup.html">Texas insurance department’s guide</a> distinguishes these plan sets.</p><p>People newly eligible from 2020 cannot purchase policies covering the Part B deductible. States with alternative Medigap standardization require a separate policy comparison. <a href={law}>See sections 1882(s) and (z).</a></p></aside>
        <p>Do not use one deadline for every event. An involuntary termination notice may open the window earlier than a voluntary switch. Have Medicare or your state insurance department identify the event, available policies, required evidence, and application deadline.</p>
      </section>
      <section id="state-rules"><h2>Verify state protections for your circumstances</h2><p>States may offer additional opportunities; access for people under 65 varies. <a href={when}>Medicare directs consumers to their state insurance department.</a> Ask these questions instead of relying on a general claim about a birthday rule:</p><ul><li>Does the rule cover people leaving MA, or only existing Medigap policyholders changing policies?</li><li>Which ages, plans, and insurers qualify?</li><li>What dates and documentation apply?</li><li>Does it protect acceptance, health-based pricing, and pre-existing-condition coverage?</li></ul><p>Record the official source and verification date. A rule for another state or a different policyholder may not apply to you.</p></section>
      <section id="underwriting"><h2>Get an application decision before relying on coverage</h2><p>Without an applicable protection, medical underwriting can affect acceptance and price. A quote is not an approval. Ask what information the insurer needs and when it can provide a decision. Do not treat a general list of health conditions as a prediction of your outcome.</p><p>Guaranteed-issue protections prohibit pre-existing-condition exclusions. Initial Medigap Open Enrollment has separate waiting-period and prior-creditable-coverage rules; it is not identical to guaranteed issue. <a href={law}>Section 1882(s) distinguishes these protections.</a> Ask how your prior coverage affects your policy.</p>
        <aside className={styles.answer}><h3>Fictional example: verify before assuming</h3><p>Jordan remembers having Medigap before MA but cannot locate the dates. Jordan requests the old records and enrollment confirmation before assuming a trial right applies. The next step is to establish eligibility and policy availability—not cancel current coverage based on an estimate.</p></aside>
      </section>
      <OepRecommendations placement="medigap" />
      <section id="next-steps"><h2>Coordinate the switch with a written checklist</h2><ol><li><strong>Establish your protection or underwriting status.</strong> Save the evidence, deadline, and insurer response.</li><li><strong>Compare the full arrangement.</strong> Obtain the Medigap premium and benefits in writing and account for your other coverage costs.</li><li><strong>Resolve prescriptions separately.</strong> Newly sold Medigap policies do not include Part D. <a href={works}>Medicare explains the separate drug-coverage decision.</a></li><li><strong>Confirm acceptance and dates.</strong> Coordinate the Medigap start date, MA end date, and replacement drug coverage.</li><li><strong>Verify the transition.</strong> Follow our <Link href="/blog/switching-from-medicare-advantage-to-original-medicare-what-you-need-to-know/">guide to returning to Original Medicare</Link> and check each written confirmation.</li></ol>
        <aside className={styles.kit}><h3>Keep the decisions together</h3><p>Record confirmed answers and unresolved questions before submitting a change.</p><div><a href="/medicarefaq-ma-oep-plan-review-checklist.pdf" target="_blank" rel="noopener noreferrer">Open Plan Review Checklist (PDF)</a><Link href="/medicare-advantage-open-enrollment-resources/#plan-review-kit">View the OEP Resource Center →</Link></div></aside>
      </section>
      <section id="faqs"><h2>Questions about switching to Medigap</h2>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}<p>Contact <a href="tel:18006334227">1-800-MEDICARE</a>, your state insurance department, or your <a href="https://www.shiphelp.org/">State Health Insurance Assistance Program</a> for help checking your circumstances.</p><p className={styles.sourceNote}>Federal sources checked November 5, 2026; individual state eligibility requires verification.</p></section>
    </div>
  </article>;
}
