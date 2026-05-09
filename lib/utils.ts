import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildWhatsAppUrl(message: string, phone: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppFromForm(data: {
  name: string;
  phone: string;
  service: string;
  quantity: string;
  message: string;
}): string {
  const text = `Hi RK Advertising! 👋
Name: ${data.name}
Phone: ${data.phone}
Service: ${data.service}
Quantity: ${data.quantity || "Not specified"}
Message: ${data.message || "—"}

Please send me a quote. Thank you!`;
  return `https://wa.me/919718665232?text=${encodeURIComponent(text)}`;
}
