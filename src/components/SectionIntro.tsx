import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionIntroProps {
  tag: string;
  title: ReactNode;
  description?: string;
  centered?: boolean;
  dark?: boolean;
  className?: string;
}

export default function SectionIntro({
  tag,
  title,
  description,
  centered = true,
  dark = false,
  className,
}: SectionIntroProps) {
  return (
    <div
      className={cn(
        "mb-14",
        centered && "text-center",
        !centered && "rtl:text-right",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 mb-4",
          centered && "justify-center",
          !centered && "   ",
        )}
      >
        <div className="h-px w-8 bg-primary" />
        <span className="text-primary font-heading font-semibold uppercase tracking-widest text-sm">
          {tag}
        </span>
        {centered && <div className="h-px w-8 bg-primary" />}
      </div>
      <h2
        className={cn(
          "font-heading font-black text-3xl lg:text-4xl uppercase leading-tight tracking-[-0.02em]",
          dark ? "text-white" : "text-gray-900",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl leading-relaxed",
            centered && "mx-auto",
            !centered && "rtl:me-auto rtl:text-right",
            dark ? "text-gray-400" : "text-gray-500",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
