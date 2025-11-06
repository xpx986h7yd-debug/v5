import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FestivalCard from "@/components/FestivalCard";
import Experience from "@/components/Experience";
import ContactForm from "@/components/ContactForm";

export default function Page() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      {/* Pas de bandeau / tagline "IMMERSION LIVE ..." — supprimé */}
      <FestivalCard />
      <Experience />
      <section className="mx-auto my-16 max-w-6xl px-6">
        <h2 className="mb-6 text-3xl font-bold">Contact</h2>
        <ContactForm />
      </section>
    </main>
  );
}
