import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, PageIntro, SiteFrame } from "@/components/site-frame";
import { publicConnectQuery } from "@/lib/public-content";

export const Route = createFileRoute("/public-connect")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicConnectQuery),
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
  const content = Route.useLoaderData();
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("all");
  const activeCategory = categories.find((item) => item.id === category);
  const archivedItems = [
    ...content.gallery.map((item) => ({
      id: item.id,
      category: item.category,
      titleHi: item.title_hi,
      titleEn: item.title_en,
      descriptionHi: item.description_hi,
      descriptionEn: item.description_en,
      date: item.event_date,
      image: item.image_url,
      location: "",
    })),
    ...content.events.map((item) => ({
      id: item.id,
      category: item.category,
      titleHi: item.title_hi,
      titleEn: item.title_en,
      descriptionHi: item.description_hi,
      descriptionEn: item.description_en,
      date: item.event_date,
      image: item.featured_image,
      location: item.location,
    })),
  ];
  const years = [...new Set(archivedItems.flatMap((item) => item.date ? [item.date.slice(0, 4)] : []))].sort((a, b) => b.localeCompare(a));
  const visibleItems = archivedItems.filter((item) => {
    const matchesCategory = category === "all" || (category === "meetings" && ["meetings", "public-meetings"].includes(item.category)) || item.category === category;
    const matchesYear = year === "all" || item.date?.startsWith(year);
    const searchable = `${item.titleHi} ${item.titleEn} ${item.descriptionHi} ${item.descriptionEn} ${item.location}`.toLocaleLowerCase();
    return matchesCategory && matchesYear && searchable.includes(search.trim().toLocaleLowerCase());
  });

  return (
    <SiteFrame>
      <PageIntro eyebrow={textFor(locale, "जनसंवाद अभिलेख", "Public Engagement Archive")}
        title={textFor(locale, "जनता के बीच, जनता के साथ", "Among the People, Alongside the People")}
        description={textFor(locale, "सार्वजनिक बैठकों, क्षेत्रीय संवाद और सामाजिक आयोजनों का सत्यापित अभिलेख।", "A verified archive of public meetings, community discussions and social events.")} />
      <section className="site-container py-10 sm:py-14 lg:py-16">
        <div className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={textFor(locale, "श्रेणी से छाँटें", "Filter by category")}>
            {categories.map((item) => (
              <Button key={item.id} type="button" size="sm" variant={category === item.id ? "default" : "outline"} onClick={() => setCategory(item.id)} aria-pressed={category === item.id}>
                {textFor(locale, item.hi, item.en)}
              </Button>
            ))}
          </div>
          <label className="relative block w-full sm:max-w-xs">
            <span className="sr-only">{textFor(locale, "जनसंवाद खोजें", "Search public engagement")}</span>
            <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={search} onChange={(event) => setSearch(event.currentTarget.value)} className="pl-9" placeholder={textFor(locale, "खोजें", "Search archive")} />
          </label>
          <div className="w-full sm:max-w-44">
            <Select value={year} onValueChange={setYear}>
              <SelectTrigger aria-label={textFor(locale, "वर्ष से छाँटें", "Filter by year")}><SelectValue placeholder={textFor(locale, "सभी वर्ष", "All years")} /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{textFor(locale, "सभी वर्ष", "All years")}</SelectItem>
                {years.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="py-8">
          {visibleItems.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleItems.map((item) => (
                <article key={item.id} className="border border-border bg-card">
                  {item.image && <img src={item.image} alt={textFor(locale, item.titleHi, item.titleEn)} loading="lazy" className="aspect-[4/3] w-full object-cover" />}
                  <div className="p-5">
                    {item.date && <time dateTime={item.date} className="text-xs text-muted-foreground">{new Date(item.date).toLocaleDateString(locale === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" })}</time>}
                    <h2 className="mt-2 font-hindi text-xl font-bold">{textFor(locale, item.titleHi, item.titleEn)}</h2>
                    {item.location && <p className="mt-1 text-xs text-muted-foreground">{item.location}</p>}
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{textFor(locale, item.descriptionHi, item.descriptionEn)}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EditorialEmpty
              title={search.trim() ? textFor(locale, "कोई मेल खाती प्रविष्टि नहीं मिली", "No matching entries found") : textFor(locale, "अभी कोई प्रविष्टि प्रकाशित नहीं है", "No entries have been published yet")}
              description={textFor(locale, `श्रेणी: ${activeCategory?.hi ?? "सभी"} — नागरिकों की निजता और सहमति का सम्मान करते हुए सत्यापित सामग्री जोड़ी जाएगी।`, `Category: ${activeCategory?.en ?? "All"} — verified material will be added with respect for citizens' privacy and consent.`)}
            />
          )}
        </div>
      </section>
    </SiteFrame>
  );
}