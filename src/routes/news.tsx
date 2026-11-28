import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, PageIntro, SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/news")({
  head: () => ({ meta: [
    { title: "Newsroom | Sharda Raj" },
    { name: "description", content: "Official statements, press releases, news coverage, events and announcements from Sharda Raj." },
    { property: "og:title", content: "Newsroom | Sharda Raj" },
    { property: "og:description", content: "Verified updates and official statements from Sharda Raj." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: NewsroomPage,
});

const categories = [
  { id: "all", hi: "सभी अपडेट", en: "All updates" },
  { id: "press", hi: "प्रेस विज्ञप्ति", en: "Press releases" },
  { id: "statements", hi: "सार्वजनिक वक्तव्य", en: "Public statements" },
  { id: "coverage", hi: "समाचार कवरेज", en: "News coverage" },
  { id: "events", hi: "कार्यक्रम", en: "Events" },
  { id: "announcements", hi: "घोषणाएँ", en: "Announcements" },
];

function NewsroomPage() {
  const { locale } = useLocale();
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const selected = useMemo(() => categories.find((item) => item.id === category), [category]);

  return (
    <SiteFrame>
      <PageIntro eyebrow={textFor(locale, "आधिकारिक अपडेट", "Official Updates")} title={textFor(locale, "समाचार कक्ष", "Newsroom")}
        description={textFor(locale, "सार्वजनिक वक्तव्य, प्रेस विज्ञप्ति, कार्यक्रम और सत्यापित समाचार एक जगह।", "Public statements, press releases, events and verified news, in one place.")} />
      <section className="site-container py-10 sm:py-14 lg:py-16">
        <div className="flex flex-col gap-5 border-b border-border pb-6">
          <label className="relative block w-full sm:max-w-md">
            <span className="sr-only">{textFor(locale, "समाचार खोजें", "Search newsroom")}</span>
            <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={query} onChange={(event) => setQuery(event.currentTarget.value)} className="pl-9" placeholder={textFor(locale, "शीर्षक या विषय से खोजें", "Search by title or topic")} />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label={textFor(locale, "समाचार श्रेणी", "News category")}>
            {categories.map((item) => (
              <Button key={item.id} type="button" size="sm" variant={category === item.id ? "default" : "outline"} aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>
                {textFor(locale, item.hi, item.en)}
              </Button>
            ))}
          </div>
        </div>
        <div className="py-8">
          <EditorialEmpty
            title={query.trim() ? textFor(locale, "कोई मेल खाता प्रकाशित लेख नहीं मिला", "No matching published articles found") : textFor(locale, "अभी कोई समाचार प्रकाशित नहीं है", "No articles have been published yet")}
            description={textFor(locale, `चयनित श्रेणी: ${selected?.hi ?? "सभी अपडेट"}। केवल प्रकाशित और सत्यापित सामग्री यहाँ दिखाई जाएगी।`, `Selected category: ${selected?.en ?? "All updates"}. Only published, verified content will appear here.`)}
          />
        </div>
        <p className="border-t border-border pt-5 text-xs leading-5 text-muted-foreground">
          {textFor(locale, "समाचार और सार्वजनिक वक्तव्य उनकी भाषा, प्रकाशन तिथि और संपादकीय पुष्टि सहित प्रकाशित होंगे।", "News and public statements will be published with language, date and editorial verification details.")}
        </p>
      </section>
    </SiteFrame>
  );
}