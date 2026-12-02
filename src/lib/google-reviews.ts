// Server-side only: imported by server components, so the API key never reaches the browser.
import { fullAddress, site } from "./site";

/**
 * Google reviews via the Places API (New).
 * Needs GOOGLE_PLACES_API_KEY (Places API (New) enabled). GOOGLE_PLACE_ID is optional:
 * without it the listing ("Marzavas and sons", 800 Broadway Ave) is looked up by name near its map pin.
 * Results are cached and refreshed daily. Google returns at most 5 reviews per place.
 */

export type Review = {
  name: string;
  text: string;
  rating: number;
  /** Link to the reviewer's Google profile/review (Google's attribution requirement). */
  url?: string;
  when?: string;
};

export type ReviewsData = {
  reviews: Review[];
  rating?: number;
  total?: number;
  url: string;
  source: "google" | "fallback";
};

const REFRESH_SECONDS = 60 * 60 * 24;
const API = "https://places.googleapis.com/v1";

/** Shown until the Google key is configured (or if Google is unreachable). */
const fallback: Review[] = [
  {
    name: "Rachel Grady",
    rating: 5,
    text: "I love the home they always customize our family jewelry. There are always working with the community and giving back and is greatly appreciated.",
  },
  {
    name: "Kyle Riggs",
    rating: 5,
    text: "Super friendly and willing to work with you every thing is hand made and one of a kind piece. Price is very good I have bought all my jewelry from here will never go any where else",
  },
  {
    name: "Rafael Guzman",
    rating: 5,
    text: "Mr. MARZAVAS AND HIS SON ARE TRULY GENUINE PEOPLE. VERY HONEST AND trustworthy.  My wife and I love it there for any jewelry needs.",
  },
];

type PlaceReview = {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  relativePublishTimeDescription?: string;
  authorAttribution?: { displayName?: string; uri?: string };
};

async function findPlaceId(key: string): Promise<string | null> {
  const res = await fetch(`${API}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id",
    },
    // Locked to the listing's own name and pin so the right Google listing is used.
    body: JSON.stringify({
      textQuery: `${site.googlePlace.name}, ${fullAddress}`,
      locationBias: {
        circle: { center: { latitude: site.googlePlace.lat, longitude: site.googlePlace.lng }, radius: 150 },
      },
      pageSize: 1,
    }),
    next: { revalidate: REFRESH_SECONDS },
  });
  if (!res.ok) throw new Error(`Places search ${res.status}`);
  const data = (await res.json()) as { places?: { id: string }[] };
  return data.places?.[0]?.id ?? null;
}

export async function getReviews(): Promise<ReviewsData> {
  const fallbackData: ReviewsData = { reviews: fallback, url: site.reviewsUrl, source: "fallback" };
  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) return fallbackData;

  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(key));
    if (!placeId) return fallbackData;

    const res = await fetch(`${API}/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
      next: { revalidate: REFRESH_SECONDS },
    });
    if (!res.ok) throw new Error(`Place details ${res.status}`);
    const place = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: PlaceReview[];
    };

    const reviews: Review[] = (place.reviews ?? [])
      .map((r) => ({
        name: r.authorAttribution?.displayName ?? "Google user",
        url: r.authorAttribution?.uri,
        rating: r.rating ?? 5,
        text: (r.originalText?.text || r.text?.text || "").trim(),
        when: r.relativePublishTimeDescription,
      }))
      .filter((r) => r.text && r.rating >= 4);

    if (reviews.length === 0) return fallbackData;
    return {
      reviews,
      rating: place.rating,
      total: place.userRatingCount,
      url: place.googleMapsUri || site.reviewsUrl,
      source: "google",
    };
  } catch (err) {
    console.error("[google-reviews]", err);
    return fallbackData;
  }
}
