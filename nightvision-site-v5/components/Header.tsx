import Image from "next/image";

export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-black/40 backdrop-blur border-b border-white/10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="relative h-10 md:h-16 lg:h-24">
          {/* Le logo du header (petit). Le logo géant est géré dans le Hero */}
          <Image src="/logo.svg" alt="Night Vision" width={250} height={80} className="h-full w-auto" priority />
        </div>
      </div>
    </header>
  )
}
