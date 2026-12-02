import Button from "../Button";

const steps = [
  { num: "01", title: "Consultation", text: "Share your inspiration, budget, and timeline. We listen before we begin." },
  { num: "02", title: "Design", text: "Explore the setting, gemstones, and metal, refining the details together." },
  { num: "03", title: "Handcrafted", text: "Your piece is crafted, finished, and fitted, ready to become part of your story." },
];

/** Figma "Custom Jewelry" › Main content (2040:7198): intro row and the three-step guided process. */
export default function CustomSteps() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div data-reveal-stagger className="flex max-w-[736px] flex-col gap-4">
            <h2 className="heading-xl">From a conversation to a keepsake.</h2>
            <p className="text-[16px] leading-[1.5]">
              Bring a photograph, a sketch, a family stone, or simply an idea. We will help you find the starting point.
            </p>
          </div>
          <div data-reveal>
            <Button href="#design-your-ring" className="h-[54px]">
              Start Your Design
            </Button>
          </div>
        </div>

        <ol data-reveal-stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.num} className="flex flex-col gap-4 rounded-[8px] bg-surface p-6 lg:gap-6 lg:p-8">
              <p className="font-serif text-[40px] leading-[1.15] font-bold">{s.num}</p>
              <h3 className="font-serif text-[28px] leading-[1.2] font-bold">{s.title}</h3>
              <p className="text-[16px] leading-[1.5]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
