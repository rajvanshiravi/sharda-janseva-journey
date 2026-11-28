import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, PageIntro, SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/public-connect")({
  head: () => ({ meta: [
    { title: "Public Connect | Sharda Raj" },
    { name: "description", content: "A public engagement archive for community meetings, visits, discussions and social events." },
    { property: "og:title", content: "Public Connect | Sharda Raj" },
    { property: "og:description", content: "Public meetings and community engagement, shared with verified context." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PublicConnectPage,
});

const categories = [
  { id: "all", hi: "सभी", en: "All" },
  { id: "meetings", hi: "जनसभा", en: "Public Meetings" },
  { id: "visits", hi: "क्षेत्र भ्रमण", en: "Visits" },
  { id: "discussions", hi: "चर्चा", en: "Discussions" },
  { id: "events", hi: "सामाजिक कार्यक्रम", en: "Social Events" },
];

function PublicConnectPage() {
  const { locale } = useLocale();
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const activeCategory = useMemo(() => categories.find((item) => item.id === category), [category]);

  return (
    <SiteFrame>
      <PageIntro eyebrow={textFor(locale, "जनसंवाद अभिलेख", "Public Engagement Archive")}
        title={textFor(locale, "जनता के बीच, जनता के साथ", "Among the People, Alongside the People")}
        description={textFor(locale, "सार्वजनिक बैठकों, क्षेत्रीय संवाद और सामाजिक आयोजनों का सत्यापित अभिलेख।", "A verified archive of public meetings, community discussions and social events.")} />
      <section className="site-container py-10 sm:py-14 lg:py-16">
        <div className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={textFor(locale, "श्रेणी से छाँटें", "Filter by category")}>
            {categories.map((item) => (
              <button key={item.id} type="button" onClick={() => setCategory(item.id)} aria-pressed={category === item.id}
                className={`min-h-10 border px-3 text-sm transition-colors ${category === item.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover:border-primary/40"}`}>
                {textFor(locale, item.hi, item.en)}
              </button>
            ))}
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">{textFor(locale, "जनसंवाद खोजें", "Search public engagement")}</span>
            <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(event) => setSearch(event.currentTarget.value)} className="pl-9" placeholder={textFor(locale, "खोजें", "Search archive")} />
          </label>
        </div>
        <div className="py-8">
          <EditorialEmpty
            title={search.trim() ? textFor(locale, "कोई मेल खाती प्रविष्टि नहीं मिली", "No matching entries found") : textFor(locale, "अभी कोई प्रविष्टि प्रकाशित नहीं है", "No entries have been published yet")}
            description={textFor(locale, `श्रेणी: ${activeCategory?.hi ?? "सभी"} — नागरिकों की निजता और सहमति का सम्मान करते हुए सत्यापित सामग्री जोड़ी जाएगी।`, `Category: ${activeCategory?.en ?? "All"} — verified material will be added with respect for citizens' privacy and consent.`)}
          />
        </div>
      </section>
    </SiteFrame>
  );
}