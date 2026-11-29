import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, PageIntro, SiteFrame } from "@/components/site-frame";
import { publicTimelineQuery } from "@/lib/public-content";

export const Route = createFileRoute("/public-journey")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicTimelineQuery),
  head: () => ({
    meta: [
      { title: "Public Journey | Sharda Raj" },
      {
        name: "description",
        content:
          "A chronological record of Sharda Raj's verified public responsibilities, appointments and milestones.",
      },
      { property: "og:title", content: "Public Journey | Sharda Raj" },
      { property: "og:description", content: "Verified milestones from Sharda Raj's public life." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PublicJourneyPage,
});

function PublicJourneyPage() {
  const { locale } = useLocale();
  const timeline = Route.useLoaderData();

  return (
    <SiteFrame>
      <PageIntro
        eyebrow={textFor(locale, "सार्वजनिक जीवन", "Public Life")}
        title={textFor(locale, "जनसेवा की यात्रा", "A Public Journey")}
        description={textFor(
          locale,
          "सार्वजनिक दायित्वों और महत्वपूर्ण पड़ावों का क्रमबद्ध, सत्यापित अभिलेख।",
          "A chronological, verified record of public responsibilities and important milestones.",
        )}
      />
      <section className="site-container grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16 lg:py-20">
        <div className="flex items-start gap-3 text-primary">
          <CalendarDays aria-hidden="true" className="mt-1 size-5" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em]">
              {textFor(locale, "कालक्रम", "Chronology")}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {textFor(locale, "1972 — 2026", "1972 — 2026")}
            </p>
          </div>
        </div>
        {timeline.length ? (
          <ol className="relative space-y-10 pl-8 before:absolute before:bottom-2 before:left-[4.5px] before:top-2 before:w-px before:bg-border">
            {timeline.map((milestone) => (
              <li
                key={milestone.id}
                className="relative border-b border-border/70 pb-8 last:border-b-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-8 top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-background"
                />
                <p className="text-sm font-semibold tabular-nums tracking-wide text-primary">
                  {milestone.year || textFor(locale, "चुनावी अभियान", "Electoral Campaign")}
                </p>
                <h2 className="mt-2 font-hindi text-2xl font-bold leading-snug">
                  {textFor(locale, milestone.title_hi, milestone.title_en)}
                </h2>
                <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
                  {textFor(locale, milestone.description_hi, milestone.description_en)}
                </p>
                {milestone.image_url && (
                  <img
                    src={milestone.image_url}
                    alt={textFor(locale, milestone.title_hi, milestone.title_en)}
                    loading="lazy"
                    className="mt-4 aspect-[16/9] w-full max-w-xl object-cover"
                  />
                )}
              </li>
            ))}
          </ol>
        ) : (
          <div className="relative pl-7 before:absolute before:bottom-0 before:left-1 before:top-0 before:w-px before:bg-border">
            <span
              className="absolute left-0 top-2 size-2.5 rounded-full bg-primary ring-4 ring-background"
              aria-hidden="true"
            />
            <EditorialEmpty
              title={textFor(
                locale,
                "सत्यापित पड़ाव अभी प्रकाशित नहीं हैं",
                "Verified milestones are not published yet",
              )}
              description={textFor(
                locale,
                "हर प्रविष्टि में वर्ष, भूमिका और संदर्भ की पुष्टि के बाद ही जानकारी जोड़ी जाएगी।",
                "Each entry will be added only after its year, role and context have been confirmed.",
              )}
            />
          </div>
        )}
      </section>
      <section className="border-y border-border bg-card">
        <div className="site-container py-10 sm:py-12">
          <p className="max-w-3xl font-hindi text-sm leading-7 text-muted-foreground">
            {textFor(
              locale,
              "प्रकाशन नीति: इस कालक्रम में अपुष्ट तिथियाँ, पदनाम, पुरस्कार या उपलब्धियाँ शामिल नहीं की जाएँगी।",
              "Publication note: unverified dates, titles, awards or achievements will not be included in this timeline.",
            )}
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
