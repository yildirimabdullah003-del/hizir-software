import { cn } from "@/lib/utils";

/**
 * v4 sayfa kabı: en fazla 1440px, kenar boşluğu clamp(20px, 4vw, 56px).
 * Her şey sola hizalıdır (docs/redesign-v4/DESIGN.md "Izgara ve yerleşim").
 */
export function Container({
  as: Tag = "div",
  className,
  children,
  ...props
}: {
  as?: "div" | "section" | "header" | "footer" | "nav" | "article";
  className?: string;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full max-w-[1440px] px-[clamp(20px,4vw,56px)]",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
