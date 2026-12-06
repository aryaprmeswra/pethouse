import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FlashSaleCard } from "@/components/shop/FlashSaleCard";
import { FLASH_SALE_DURATION_SECONDS, FLASH_SALE_PRODUCTS } from "@/data/home";
import { useCountdown } from "@/hooks/useCountdown";
import { padTwoDigits } from "@/utils/format";

function CountdownTimer() {
  const { hours, minutes, seconds } = useCountdown(FLASH_SALE_DURATION_SECONDS);

  return (
    <div className="flex items-center gap-space-sm">
      <span className="text-body-md text-outline">Berakhir dalam:</span>
      <div
        role="timer"
        className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1 text-body-bold text-on-primary"
      >
        {padTwoDigits(hours)}:{padTwoDigits(minutes)}:{padTwoDigits(seconds)}
      </div>
    </div>
  );
}

export function FlashSaleSection() {
  return (
    <Section id="pet-shop-section">
      <SectionHeader
        eyebrow="Pet Shop Flash Sale Hari Ini"
        eyebrowIcon="local_fire_department"
        title="Pakan & Suplemen Rekomendasi Dokter"
        aside={<CountdownTimer />}
      />
      <div className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
        {FLASH_SALE_PRODUCTS.map((product) => (
          <FlashSaleCard key={product.id} product={product} />
        ))}
      </div>
    </Section>
  );
}
