import PageHero from "../page/PageHero";

/** Figma "Custom Jewelry" › Hero (2040:7191). */
export default function CustomHero() {
  return (
    <PageHero
      eyebrow="Designed Around You"
      title={
        <>
          Your vision.
          <br />
          Beautifully crafted.
        </>
      }
      text="Turn an idea, a favorite gemstone, or a family piece into jewelry that feels entirely your own."
      cta={{ label: "Start Your Design", href: "#design-your-ring" }}
      image="/images/custom/hero.jpg"
      alt="Loose diamond resting on a hand-drawn ring sketch"
      imageClass="object-[70%_center] md:object-center"
    />
  );
}
