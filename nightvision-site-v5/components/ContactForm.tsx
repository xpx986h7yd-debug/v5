"use client";
import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState<boolean | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setOk(null);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    setOk(res.ok);
    setLoading(false);
    if (res.ok) form.reset();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input name="name" placeholder="Votre nom" className="w-full rounded-lg bg-zinc-900 p-3" required/>
      <input type="email" name="email" placeholder="Votre email" className="w-full rounded-lg bg-zinc-900 p-3" required/>
      <textarea name="message" placeholder="Votre message" rows={6} className="w-full rounded-lg bg-zinc-900 p-3" required/>
      <button
        type="submit"
        disabled={loading}
        className="rounded-2xl px-5 py-3 font-semibold bg-red-600 text-white disabled:opacity-50"
      >
        {loading ? "Envoi..." : "Envoyer"}
      </button>
      {ok === true && <p className="text-green-500">Message envoyé ✅</p>}
      {ok === false && <p className="text-red-500">Erreur d’envoi. Réessayez.</p>}
    </form>
  );
}
