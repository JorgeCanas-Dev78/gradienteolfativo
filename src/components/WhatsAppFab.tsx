import { MessageCircle } from "lucide-react";
import { SITE, waLink } from "@/data/site";

export function WhatsAppFab() {
  return (
    <a
      href={waLink(`Olá ${SITE.name}, gostaria de mais informações.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="wa-pulse fixed bottom-4 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
