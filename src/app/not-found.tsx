import Button from "@/components/Button";
import { site } from "@/lib/site";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-[1920px] flex-col items-start justify-center gap-4 px-5 py-24 laptop:px-10 desktop:px-20">
      <p className="text-[16px] leading-[1.5]">404</p>
      <h1 className="heading-xl">We couldn’t find that page.</h1>
      <p className="max-w-[560px] text-[16px] leading-[1.5]">
        It may have moved, or it isn’t ready yet. Head back to the home page, or call us at {site.phone}.
      </p>
      <div className="flex flex-wrap gap-3 pt-2">
        <Button href="/">Back to Home</Button>
      </div>
    </main>
  );
}
