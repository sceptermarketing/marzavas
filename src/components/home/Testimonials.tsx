import { getReviews } from "@/lib/google-reviews";
import ReviewsCarousel from "./ReviewsCarousel";

/** Server component: loads Google reviews (cached daily) and hands them to the carousel. */
export default async function Testimonials() {
  const data = await getReviews();
  return <ReviewsCarousel data={data} />;
}
