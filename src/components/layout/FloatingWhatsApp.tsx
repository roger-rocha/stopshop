import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { cn, whatsappLink } from "@/lib/utils";
import styles from "./FloatingWhatsApp.module.css";

interface FloatingWhatsAppProps {
  whatsapp?: string;
}

export function FloatingWhatsApp({
  whatsapp = "554732557000",
}: FloatingWhatsAppProps) {
  return (
    <a
      href={whatsappLink(
        whatsapp,
        "Olá! Gostaria de informações sobre o Stop Shop."
      )}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        styles.enter,
        "fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-white shadow-whatsapp ease-[cubic-bezier(0.16,1,0.3,1)] hover:[transform:scale(1.1)] hover:shadow-whatsapp-hover active:[transform:scale(0.95)]"
      )}
      aria-label="Fale pelo WhatsApp"
    >
      <WhatsAppIcon className="h-9 w-9" />
    </a>
  );
}
