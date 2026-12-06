import { LegalDocumentView } from "@/components/legal/LegalDocumentView";
import { MEDICAL_RECORD_POLICY_DOCUMENT, TERMS_DOCUMENT } from "@/data/legal";

export function TermsPage() {
  return <LegalDocumentView document={TERMS_DOCUMENT} />;
}

export function MedicalRecordPolicyPage() {
  return <LegalDocumentView document={MEDICAL_RECORD_POLICY_DOCUMENT} />;
}
