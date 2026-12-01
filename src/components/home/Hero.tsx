import Image from "next/image";
import Button from "../Button";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Full-width background */}
      <Image
        src="/images/hero.png"
        alt="Hand wearing a sapphire and diamond ring"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[65%_center] md:object-center"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/45 to-black/0" />

      {/* 1440 content container */}
      <div className="relative mx-auto flex h-[560px] w-full max-w-[1440px] flex-col items-start justify-center gap-4 px-4 py-20 md:h-[666px] md:p-20">
        <div className="flex w-full max-w-[563px] flex-col gap-3 text-white">
          <h1 className="font-serif text-[40px] leading-[1.2] font-bold tracking-[0.56px] md:text-[56px]">
            Redefining Elegance
            <br />
            for the Modern You.
          </h1>
          <p className="text-[16px] leading-[1.5]">
            Discover jewelry crafted to capture your essence, designed for confidence.
          </p>
        </div>
        <Button href="/jewelry" variant="light">
          Explore Now
        </Button>
        {/* Slide indicators */}
        <div aria-hidden className="absolute bottom-[69px] left-4 flex items-center gap-2 md:left-auto md:right-[116px]">
          <span className="h-[5px] w-[32.37px] rounded-[10px] bg-white/50 backdrop-blur-[27px]" />
          <span className="h-[5px] w-[58.57px] rounded-[10px] bg-white" />
          <span className="h-[5px] w-[32.37px] rounded-[10px] bg-white/50 backdrop-blur-[27px]" />
          <span className="h-[5px] w-[32.81px] rounded-[10px] bg-white/50 backdrop-blur-[27px]" />
          <span className="h-[5px] w-[32.81px] rounded-[10px] bg-white/50 backdrop-blur-[27px]" />
        </div>
      </div>
    </section>
  );
}
