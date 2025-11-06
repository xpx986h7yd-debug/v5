import Image from "next/image";

export default function FestivalCard() {
  return (
    <section className="mx-auto my-16 max-w-6xl px-6">
      <h2 className="mb-6 text-3xl font-bold">Modèle Festival</h2>
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
        <Image
          src="/images/distributeur-festival.jpg"
          alt="Distributeur Night Vision - Festival"
          width={1920}
          height={1280}
          className="w-full h-auto object-cover"
          priority
        />
      </div>
    </section>
  )
}
