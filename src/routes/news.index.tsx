import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, PageIntro, SiteFrame } from "@/components/site-frame";
import { publicNewsQuery } from "@/lib/public-content";

export const Route = createFileRoute("/news/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicNewsQuery),
  head: () => ({
    meta: [
      { title: "Newsroom | Sharda Raj" },
      {
        name: "description",
        content:
          "Official statements, press releases, news coverage, events and announcements from Sharda Raj.",
      },
      { property: "og:title", content: "Newsroom | Sharda Raj" },
      {
        property: "og:description",
        content: "Verified updates and official statements from Sharda Raj.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NewsroomPage,
});

const categories = [
  { id: "all", hi: "सभी अपडेट", en: "All updates" },
  { id: "press-releases", hi: "प्रेस विज्ञप्ति", en: "Press releases" },
  { id: "public-statements", hi: "सार्वजनिक वक्तव्य", en: "Public statements" },
  { id: "news-coverage", hi: "समाचार कवरेज", en: "News coverage" },
  { id: "events", hi: "कार्यक्रम", en: "Events" },
  { id: "announcements", hi: "घोषणाएँ", en: "Announcements" },
];

function NewsroomPage() {
  const { locale } = useLocale();
  const articles = Route.useLoaderData();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [page, setPage] = useState(1);
  const selected = useMemo(() => categories.find((item) => item.id === category), [category]);
  const filtered = articles.filter((article) => {
    const matchesCategory = category === "all" || article.category === category;
    const haystack =
      `${article.title_hi} ${article.title_en} ${article.excerpt_hi} ${article.excerpt_en}`.toLocaleLowerCase();
    const matchesQuery = haystack.includes(query.trim().toLocaleLowerCase());
    const matchesDate =
      !fromDate || Boolean(article.published_at && article.published_at.slice(0, 10) >= fromDate);
    return matchesCategory && matchesQuery && matchesDate;
  });
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleArticles = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <SiteFrame>
      <PageIntro
        eyebrow={textFor(locale, "आधिकारिक अपडेट", "Official Updates")}
        title={textFor(locale, "समाचार कक्ष", "Newsroom")}
        description={textFor(
          locale,
          "सार्वजनिक वक्तव्य, प्रेस विज्ञप्ति, कार्यक्रम और सत्यापित समाचार एक जगह।",
          "Public statements, press releases, events and verified news, in one place.",
        )}
      />
      <section className="site-container py-10 sm:py-14 lg:py-16">
        <div className="flex flex-col gap-5 border-b border-border pb-6">
          <label className="relative block w-full sm:max-w-md">
            <span className="sr-only">{textFor(locale, "समाचार खोजें", "Search newsroom")}</span>
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={query}
              onChange={(event) => {
                setQuery(event.currentTarget.value);
                setPage(1);
              }}
              className="pl-9"
              placeholder={textFor(locale, "शीर्षक या विषय से खोजें", "Search by title or topic")}
            />
          </label>
          <label className="flex max-w-xs flex-col gap-2 text-sm">
            <span className="font-medium">{textFor(locale, "इस तारीख से", "From date")}</span>
            <Input
              type="date"
              value={fromDate}
              onChange={(event) => {
                setFromDate(event.currentTarget.value);
                setPage(1);
              }}
            />
          </label>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={textFor(locale, "समाचार श्रेणी", "News category")}
          >
            {categories.map((item) => (
              <Button
                key={item.id}
                type="button"
                size="sm"
                variant={category === item.id ? "default" : "outline"}
                aria-pressed={category === item.id}
                onClick={() => {
                  setCategory(item.id);
                  setPage(1);
                }}
              >
                {textFor(locale, item.hi, item.en)}
              </Button>
            ))}
          </div>
        </div>
        {visibleArticles.length ? (
          <div className="grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => {
              const catMeta = categories.find((item) => item.id === article.category);
              const catLabel = catMeta
                ? textFor(locale, catMeta.hi, catMeta.en)
                : article.category.replaceAll("-", " ");
              return (
                <article key={article.id} className="flex flex-col border border-border bg-card">
                  {article.featured_image && (
                    <img
                      src={article.featured_image}
                      alt={textFor(locale, article.title_hi, article.title_en)}
                      loading="lazy"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {catLabel}
                    </p>
                    {article.published_at && (
                      <time
                        className="mt-2 text-xs text-muted-foreground"
                        dateTime={article.published_at}
                      >
                        {new Date(article.published_at).toLocaleDateString(
                          locale === "hi" ? "hi-IN" : "en-IN",
                          { day: "numeric", month: "long", year: "numeric" },
                        )}
                      </time>
                    )}
                    <h2 className="mt-3 font-hindi text-xl font-bold leading-snug">
                      {textFor(locale, article.title_hi, article.title_en)}
                    </h2>
                    <p className="mt-2 line-clamp-4 text-sm leading-6 text-muted-foreground">
                      {textFor(locale, article.excerpt_hi, article.excerpt_en)}
                    </p>
                    <div className="mt-auto pt-5">
                      <Link
                        to="/news/$slug"
                        params={{ slug: article.slug }}
                        className="text-sm font-semibold text-primary"
                      >
                        {textFor(locale, "पूरा पढ़ें", "Read full article")}{" "}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="py-8">
            <EditorialEmpty
              title={
                articles.length === 0
                  ? textFor(
                      locale,
                      "अभी कोई समाचार प्रकाशित नहीं है",
                      "No articles have been published yet",
                    )
                  : textFor(
                      locale,
                      "कोई मेल खाता प्रकाशित लेख नहीं मिला",
                      "No matching published articles found",
                    )
              }
              description={textFor(
                locale,
                `चयनित श्रेणी: ${selected?.hi ?? "सभी अपडेट"}। केवल प्रकाशित और सत्यापित सामग्री यहाँ दिखाई जाएगी।`,
                `Selected category: ${selected?.en ?? "All updates"}. Only published, verified content will appear here.`,
              )}
            />
          </div>
        )}
        {filtered.length > pageSize && (
          <div className="flex items-center justify-between border-t border-border py-5">
            <Button
              type="button"
              variant="outline"
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            >
              {textFor(locale, "पिछला", "Previous")}
            </Button>
            <p className="text-sm text-muted-foreground">
              {textFor(locale, `पृष्ठ ${page} / ${pageCount}`, `Page ${page} of ${pageCount}`)}
            </p>
            <Button
              type="button"
              variant="outline"
              disabled={page >= pageCount}
              onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
            >
              {textFor(locale, "अगला", "Next")}
            </Button>
          </div>
        )}
        <p className="border-t border-border pt-5 text-xs leading-5 text-muted-foreground">
          {textFor(
            locale,
            "समाचार और सार्वजनिक वक्तव्य उनकी भाषा, प्रकाशन तिथि और संपादकीय पुष्टि सहित प्रकाशित होंगे।",
            "News and public statements will be published with language, date and editorial verification details.",
          )}
        </p>
      </section>
    </SiteFrame>
  );
}
