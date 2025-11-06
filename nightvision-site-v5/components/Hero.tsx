import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen bg-black">
      {/* LOGO géant = hauteur du hero */}
      <div className="pointer-events-none absolute left-0 top-0 hidden h-full w-auto md:block">
        <Image
          src="/logo.svg"
          alt="Night Vision"
          width={900}
          height={900}
          className="h-full w-auto object-contain opacity-95"
          priority
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-7xl items-center justify-end px-6 md:px-10">
        <div className="max-w-xl text-right">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-red-500">Night Vision</h1>
          <p className="mt-4 text-lg text-zinc-300">
            Distributeur de lunettes pour clubs et festivals.
          </p>
        </div>
      </div>
    </section>
  );
}
