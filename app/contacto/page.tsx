import type { Metadata } from "next";
import { CONTACT_EMAIL, PRIVACY_EMAIL, LEGAL_ADDRESS, LEGAL_PHONE, LEGAL_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto y soporte",
  description: "Contacta a SECOND VOW para recibir ayuda al comprar, publicar o vender un vestido de novia de segunda mano en México.",
  alternates: { canonical: "/contacto" },
};

export default function Contact() {
  const phoneDigits = LEGAL_PHONE.replace(/\D/g, "");
  const hasRealPhone = phoneDigits.length >= 10 && !/0{8}$/.test(phoneDigits);

  return <main className="legal-page">
    <h1>Contacto</h1>
    <p><strong>{LEGAL_NAME}</strong></p>
    <p>Domicilio de contacto: {LEGAL_ADDRESS}</p>
    {hasRealPhone && <p>Teléfono: <a href={`tel:${LEGAL_PHONE}`}>{LEGAL_PHONE}</a></p>}
    <p>Soporte general: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    <p>Privacidad y derechos ARCO: <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a></p>
  </main>;
}
