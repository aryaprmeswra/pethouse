import { useCallback, useState } from "react";
import { BreedingFaqSection } from "@/components/breeding/BreedingFaqSection";
import { BreedingHero } from "@/components/breeding/BreedingHero";
import { BreedingRegistrationForm } from "@/components/breeding/BreedingRegistrationForm";
import { BreedingStagesSection } from "@/components/breeding/BreedingStagesSection";
import { CandidateShowcase } from "@/components/breeding/CandidateShowcase";
import type { BreedingCandidate } from "@/types";
import { createBreedingRequest } from "@/services/breedingService";
import { useToast } from "@/context/ToastContext";
import { BreedingRequestInbox } from "@/components/breeding/BreedingRequestInbox";

export function BreedingPage() {
  const [targetCandidate, setTargetCandidate] = useState("");
  const { showToast } = useToast();

  const handleSubmitRequest = async (values: { breedingCheckInDate: string; breedingCheckOutDate: string; ownerName: string; whatsapp: string; petName: string; breed: string }, candidate: string) => {
    try {
      await createBreedingRequest({ requesterProfileId: "", targetProfileId: candidate, requestedDate: values.breedingCheckInDate, requestedEndDate: values.breedingCheckOutDate, message: `User A: ${values.ownerName}, WhatsApp: ${values.whatsapp}, Hewan: ${values.petName} (${values.breed}), kandidat: ${candidate}` });
      showToast("Permohonan breeding berhasil dikirim ke pemilik hewan target.");
    } catch (error: any) {
      showToast(error?.message ?? "Permohonan breeding belum dapat dikirim.");
    }
  };

  const handleSelectCandidate = useCallback((candidate: BreedingCandidate) => {
    setTargetCandidate(candidate.id);
    document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="flex w-full flex-col">
      <BreedingHero />
      <BreedingStagesSection />
      <CandidateShowcase onSelectCandidate={handleSelectCandidate} />
      <BreedingRegistrationForm
        targetCandidate={targetCandidate}
        onTargetCandidateChange={setTargetCandidate}
        onSubmitRequest={handleSubmitRequest}
      />
      <BreedingRequestInbox />
      <BreedingFaqSection />
    </div>
  );
}
