import { Section } from "@/components/ui/Section";
import { StatCard } from "@/components/ui/StatCard";
import { HOME_STATS } from "@/data/home";

export function StatsStrip() {
  return (
    <Section spacing="py-space-lg">
      <div className="grid grid-cols-2 gap-gutter md:grid-cols-4">
        {HOME_STATS.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>
    </Section>
  );
}
