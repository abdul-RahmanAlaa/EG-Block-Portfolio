import type { LucideIcon } from "lucide-react";

interface Stat {
  value: string;
  label: string;
  icon?: LucideIcon;
}

interface StatsBarProps {
  stats: Stat[];
  testId?: string;
}

export default function StatsBar({ stats, testId }: StatsBarProps) {
  return (
    <section className="bg-primary" data-testid={testId}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-primary">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="text-center py-2"
              data-testid={`stat-${label.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {Icon && (
                <div className="flex justify-center mb-1">
                  <Icon size={18} className="text-primary-foreground/80" />
                </div>
              )}
              <div className="font-heading font-black text-4xl lg:text-5xl text-white leading-[1.1]">
                {value}
              </div>
              <div className="text-primary-foreground/80 text-sm font-body font-medium uppercase tracking-wider">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
