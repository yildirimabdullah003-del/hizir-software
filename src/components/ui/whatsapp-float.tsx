"use client";

import { track } from "@vercel/analytics";
import { trackEvent } from "@/lib/track";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

/**
 * Sayfanın sağ altında sabit duran WhatsApp butonu (v4.1: nötr hap; marka yeşili yok,
 * vurgu yeşili ana eyleme ayrılır). Hedef kitle (restoran
 * işletmecileri) için en hızlı iletişim kanalı — her sayfadan tek dokunuşla
 * erişilir. Tıklamalar analitiğe "whatsapp_click / float" olarak düşer.
 * Numara panelden yönetilir; layout DB-öncelikli okuyup buraya geçirir.
 */
export function WhatsAppFloat({
  message,
  whatsappNumber,
}: {
  message: string;
  whatsappNumber: string;
}) {
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazın"
      onClick={() => {
        track("whatsapp_click", { product: "float" });
        trackEvent("whatsapp_click", "float");
      }}
      data-behind-menu
      className="fixed bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-paper text-ink shadow-[var(--shadow-card),inset_0_0_0_1px_var(--color-rule)] transition-colors duration-150 hover:bg-stone"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
