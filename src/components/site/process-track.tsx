import { pick } from "@/content/work";
import { processSteps } from "@/content/site";

/**
 * "Nasıl çalışıyoruz" izi: numaralı halkalar ince bir çizgiyle bağlanır, her adım
 * altında taş zeminli bir kartta durur. Sitede numara yalnızca süreç adımlarında kullanılır.
 * Ana sayfa ve /hizmetler, /hakkimizda aynı bileşeni paylaşır.
 */
export function ProcessTrack({ locale, cardClassName = "bg-stone" }: { locale: string; cardClassName?: string }) {
  return (
    <ol className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step, i) => (
        <li key={i} className="flex flex-col">
          <div className="flex items-center gap-3" aria-hidden="true">
            <span className="tabular flex size-11 shrink-0 items-center justify-center rounded-full border border-ink text-[15px] font-semibold text-ink">
              {i + 1}
            </span>
            {i < processSteps.length - 1 ? (
              <span className="hidden h-px flex-1 bg-rule lg:block" />
            ) : null}
          </div>
          <div className={`mt-4 flex-1 rounded-[20px] p-6 ${cardClassName}`}>
            <h3 className="text-lg font-semibold text-ink">
              <span className="sr-only">{i + 1}. </span>
              {pick(step.title, locale)}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-graphite">
              {pick(step.description, locale)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
