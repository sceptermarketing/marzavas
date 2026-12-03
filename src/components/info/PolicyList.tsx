import Link from "next/link";

export type Policy = { id: string; title: string; paragraphs: string[]; points?: string[] };

type PolicyListProps = {
  title: React.ReactNode;
  text?: string;
  policies: Policy[];
  /** Small note under the list, e.g. when the policy was last updated. */
  note?: string;
};

/** Long-form policy copy: a sticky contents list beside numbered sections. */
export default function PolicyList({ title, text, policies, note }: PolicyListProps) {
  return (
    <section className="bg-surface">
      <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-12 px-5 py-12 md:py-16 lg:py-20 laptop:px-10 desktop:px-20">
        <div data-reveal-stagger className="flex max-w-[736px] flex-col gap-4">
          <h2 className="heading-xl">{title}</h2>
          {text && <p className="text-[16px] leading-[1.5]">{text}</p>}
        </div>

        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
          <nav aria-label="On this page" data-reveal className="rounded-[16px] bg-white p-6 lg:sticky lg:top-[130px] lg:w-[30%] lg:max-w-[400px] lg:shrink-0 lg:p-8">
            <p className="mb-4 text-[12px] leading-[1.5] font-bold tracking-[1.92px] uppercase">On this page</p>
            <ol className="flex flex-col">
              {policies.map((p, i) => (
                <li key={p.id} className="border-b border-black/10 last:border-0">
                  <Link href={`#${p.id}`} className="flex items-center gap-4 py-3 text-[16px] leading-[1.5] transition-opacity hover:opacity-60">
                    <span className="font-serif text-[20px] font-bold">{String(i + 1).padStart(2, "0")}</span>
                    {p.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="flex min-w-0 flex-1 flex-col gap-6">
            {policies.map((p, i) => (
              <article key={p.id} id={p.id} data-reveal className="scroll-mt-[120px] rounded-[16px] bg-white p-6 md:p-10">
                <div className="mb-5 flex items-baseline gap-4">
                  <span className="font-serif text-[40px] leading-[1.15] font-bold text-black/20">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-[28px] leading-[1.2] font-bold md:text-[32px]">{p.title}</h3>
                </div>
                <div className="flex flex-col gap-4 text-[16px] leading-[1.6]">
                  {p.paragraphs.map((t) => (
                    <p key={t.slice(0, 32)}>{t}</p>
                  ))}
                </div>
                {p.points && (
                  <ul className="mt-5 flex flex-col gap-3">
                    {p.points.map((t) => (
                      <li key={t} className="flex items-start gap-[14px] text-[16px] leading-[1.6]">
                        <span aria-hidden className="mt-[10px] size-[5px] shrink-0 rotate-45 bg-black" />
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
            {note && <p className="text-[14px] leading-[1.5] text-black/60">{note}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
