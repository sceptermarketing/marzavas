import Button from "../Button";

/** Figma "Personal design guidance" bar. */
export default function GuidanceBar() {
  return (
    <div
      data-reveal
      className="flex flex-col items-start gap-5 rounded-[6px] bg-[#f4f4f4] px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8 md:py-7"
    >
      <div className="flex max-w-[850px] flex-col gap-[6px]">
        <p className="font-serif text-[26px] leading-[1.2] font-bold md:text-[30px]">Not sure where to begin?</p>
        <p className="text-[14px] leading-[1.5]">Explore settings, stones, and metals with our team. We’ll help you find your starting point.</p>
      </div>
      <Button href="/contact" className="h-[54px]">
        Book a consultation
      </Button>
    </div>
  );
}
