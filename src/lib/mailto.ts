import type { FormEvent } from "react";

// Ouvre la messagerie du visiteur avec un e-mail prérempli à partir du formulaire.
// Chaque champ doit partager son <div> avec son <label>.
export function sendByEmail(event: FormEvent<HTMLFormElement>, to: string, subject: string) {
  event.preventDefault();

  const fields = event.currentTarget.querySelectorAll<
    HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
  >("input, select, textarea");

  const body = Array.from(fields)
    .filter((field) => field.value.trim())
    .map((field) => {
      const label = field.parentElement?.querySelector("label")?.textContent?.trim();
      return `${label} : ${field.value.trim()}`;
    })
    .join("\r\n");

  const link = document.createElement("a");
  link.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
