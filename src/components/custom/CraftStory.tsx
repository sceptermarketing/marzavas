import ImageStory from "../page/ImageStory";

/** Figma "Custom Jewelry" › Related content (2040:7279). */
export default function CraftStory() {
  return (
    <ImageStory
      image="/images/custom/craft.jpg"
      alt="Jeweler setting a diamond into a custom ring"
      title={
        <>
          Crafted Just for You, Designed <br className="hidden lg:block" />
          to Last Forever
        </>
      }
      paragraphs={[
        "For centuries, fine jewelry has been one of the most cherished possessions a person can own. We can combine different elements of setting, style, and gemstones for a look that is uniquely yours. Moreover, custom designed jewelry is exciting as well as affordable.",
        "Unique, personalized jewelry is made with the highest standards of craftsmanship, heavy enough to stand years of enjoyment with high quality workmanship, metals, and gemstones. Our custom rings are solidly made and comfort fitted. We hand select the diamonds and gemstones for each creation to get the best match of color and brightness and to ensure proper cut and clarity.",
        "As custom designers, as well as a diamond professionals, goldsmiths and model makers, we have over half a century of design and jewelry experience.",
      ]}
      primary={{ label: "Contact Us", href: "/contact" }}
      secondary={{ label: "Discover Our Craftsmanship", href: "/our-story" }}
    />
  );
}
