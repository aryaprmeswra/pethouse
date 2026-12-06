import { FlashSaleSection } from "@/components/home/FlashSaleSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LocationSection } from "@/components/home/LocationSection";
import { ReservationSection } from "@/components/home/ReservationSection";
import { ServicePillarsSection } from "@/components/home/ServicePillarsSection";
import { StatsStrip } from "@/components/home/StatsStrip";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { VeterinariansSection } from "@/components/home/VeterinariansSection";

export function HomePage() {
  return (
    <div className="flex w-full flex-col overflow-hidden">
      <HeroSection />
      <StatsStrip />
      <ServicePillarsSection />
      <VeterinariansSection />
      <FlashSaleSection />
      <ReservationSection />
      <TestimonialsSection />
      <LocationSection />
    </div>
  );
}
