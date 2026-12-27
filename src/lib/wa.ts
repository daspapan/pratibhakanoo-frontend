import { COMPANY } from "@/data/company";
import { whatsappLink } from "./enquiry";

/** WhatsApp chat link with a pre-filled message. Uses NEXT_PUBLIC_WHATSAPP_NUMBER, else the company phone. */
export function wa(text: string) {
  const fromEnv = whatsappLink(text);
  if (fromEnv) return fromEnv;
  const digits = COMPANY.phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
