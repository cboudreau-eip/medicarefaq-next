import { FileText } from "lucide-react";
import WorksheetPreview from "./WorksheetPreview";
import styles from "./EmailKitPreview.module.css";

export default function EmailKitPreview() {
  return (
    <div className={styles.card}>
      <FileText size={28} className={styles.kitIcon} aria-hidden="true" />
      <div className={styles.intro}>
        <h3>Get the Complete OEP Plan Review Kit</h3>
        <p>Tell us what you’d like to review first. Get all four worksheets in one email, with tips for comparing plans, checking providers and reviewing prescription costs.</p>
      </div>
      <WorksheetPreview resource="kit" />
    </div>
  );
}
