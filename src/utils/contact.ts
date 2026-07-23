import { siteConfig } from "../config/siteConfig";

export function buildWhatsAppLink(service: string) {
  const message = encodeURIComponent(
    `Hi Vijaykumar, I want to talk with you about ${service}.`
  );

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;
}

export async function sendContactForm(data: {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}) {
  const response = await fetch(siteConfig.backendContactApi, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Unable to send message.");
  }

  return response.json();
}
