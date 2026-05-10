import type { ReactNode } from "react";

interface PageHeaderProps {
  tag: string;
  title: ReactNode;
  subtitle?: string;
  testId?: string;
  headingTestId?: string;
}

export default function PageHeader({
  tag,
  title,
  subtitle,
  testId,
  headingTestId,
}: PageHeaderProps) {
  return (
    <section
      className="bg-brand-dark py-20 lg:py-28 relative overflow-hidden"
      data-testid={testId}
    >
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8 bg-orange-500" />
          <span className="text-orange-500 font-display font-bold uppercase tracking-widest text-sm">
            {tag}
          </span>
        </div>
        <h1
          className="font-display font-black text-5xl lg:text-7xl text-white uppercase leading-tight mb-6"
          data-testid={headingTestId}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
