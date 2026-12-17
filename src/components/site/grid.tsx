import { cn } from "@/lib/utils";

/**
 * 12 kolonlu ızgara, 24px oluk. Mobilde tek kolon; md ve üstünde 12 kolon.
 * Çocuklar kolon aralığını `md:col-span-*` / `md:col-start-*` ile seçer.
 * Örn: <div className="md:col-span-6"> veya <div className="md:col-start-4 md:col-span-9">.
 */
export function Grid({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-x-6 md:grid-cols-12", className)}>
      {children}
    </div>
  );
}
