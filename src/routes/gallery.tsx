import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Image, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, PageIntro, SiteFrame } from "@/components/site-frame";
import { publicGalleryQuery } from "@/lib/public-content";

export const Route = createFileRoute("/gallery")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicGalleryQuery),
  head: () => ({ meta: [
    { title: "Gallery | Sharda Raj" },
    { name: "description", content: "Photographs, public meetings, events and videos from Sharda Raj's public engagement archive." },
    { property: "og:title", content: "Gallery | Sharda Raj" },
    { property: "og:description", content: "An editorial archive of authentic public engagement photographs and video." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: GalleryPage,
});

const tabs = [
  { id: "photographs", icon: Image, hi: "तस्वीरें", en: "Photographs" },
  { id: "events", icon: Image, hi: "कार्यक्रम", en: "Events" },
  { id: "meetings", icon: Image, hi: "जनसभाएँ", en: "Public Meetings" },
  { id: "videos", icon: Play, hi: "वीडियो", en: "Videos" },
];

function GalleryPage() {
  const { locale } = useLocale();
  const items = Route.useLoaderData();
  const [activeTab, setActiveTab] = useState("photographs");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = tabs.find((tab) => tab.id === activeTab);
  const activeItems = items.filter((item) => {
    if (activeTab === "videos") return item.media_type === "video";
    if (activeTab === "events") return item.category === "events";
    if (activeTab === "meetings") return item.category === "public-meetings";
    return item.media_type === "photo";
  });
  const selectedItem = activeItems.find((item) => item.id === selectedId) ?? null;
  return (
    <SiteFrame>
      <PageIntro eyebrow={textFor(locale, "मीडिया अभिलेख", "Media Archive")} title={textFor(locale, "गैलरी", "Gallery")}
        description={textFor(locale, "सार्वजनिक बैठकों और सामाजिक गतिविधियों की प्रामाणिक तस्वीरें और वीडियो।", "Authentic photographs and video from public meetings and social activities.")} />
      <section className="site-container py-10 sm:py-14 lg:py-16">
        <div className="flex flex-wrap gap-2 border-b border-border pb-6" role="tablist" aria-label={textFor(locale, "गैलरी श्रेणी", "Gallery categories")}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <Button key={tab.id} role="tab" aria-selected={activeTab === tab.id} type="button" variant={activeTab === tab.id ? "default" : "outline"} onClick={() => setActiveTab(tab.id)} className="gap-2">
                <Icon aria-hidden="true" className="size-4" />{textFor(locale, tab.hi, tab.en)}
              </Button>
            );
          })}
        </div>
        {activeItems.length ? (
          <div className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-3">
            {activeItems.map((item) => (
              <Button key={item.id} type="button" variant="ghost" onClick={() => setSelectedId(item.id)} className="h-auto flex-col items-stretch rounded-none border border-border bg-card p-0 text-left shadow-none hover:bg-secondary/40">
                {item.image_url ? <img src={item.image_url} alt={textFor(locale, item.alt_text_hi || item.title_hi, item.alt_text_en || item.title_en)} loading="lazy" className="aspect-[4/3] w-full object-cover" /> : <div className="flex aspect-[4/3] items-center justify-center bg-secondary/60" aria-hidden="true"><Image className="size-8 text-muted-foreground" /></div>}
                <span className="block p-4">
                  <span className="block font-hindi text-lg font-bold">{textFor(locale, item.title_hi || item.description_hi, item.title_en || item.description_en)}</span>
                  {item.event_date && <time dateTime={item.event_date} className="mt-2 block text-xs text-muted-foreground">{new Date(item.event_date).toLocaleDateString(locale === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" })}</time>}
                </span>
              </Button>
            ))}
          </div>
        ) : (
          <div className="py-8">
            <div className="mb-6 flex min-h-52 flex-col justify-end border border-border bg-secondary/60 p-6 sm:min-h-64 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "आधिकारिक मीडिया", "Official media")}</p>
              <p className="mt-3 font-hindi text-2xl font-bold">{textFor(locale, "प्रामाणिक दृश्य सामग्री प्रतीक्षित है", "Authentic media is being prepared")}</p>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{textFor(locale, "तस्वीरें और वीडियो कैप्शन, तारीख और संदर्भ की पुष्टि के बाद जोड़े जाएँगे।", "Photographs and videos will be added with verified captions, dates and context.")}</p>
            </div>
            <EditorialEmpty title={textFor(locale, `अभी ${selected?.hi ?? "मीडिया"} उपलब्ध नहीं`, `No ${selected?.en?.toLowerCase() ?? "media"} available yet`)}
              description={textFor(locale, "नागरिकों की निजता और सहमति का ध्यान रखते हुए ही मीडिया प्रकाशित होगा।", "Media will be published with care for citizens' privacy and consent.")} />
          </div>
        )}
      </section>
      <Dialog open={selectedItem !== null} onOpenChange={(open) => { if (!open) setSelectedId(null); }}>
        {selectedItem && (
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="font-hindi">{textFor(locale, selectedItem.title_hi, selectedItem.title_en)}</DialogTitle>
              <DialogDescription>{textFor(locale, selectedItem.description_hi, selectedItem.description_en)}</DialogDescription>
            </DialogHeader>
            {selectedItem.image_url && <img src={selectedItem.image_url} alt={textFor(locale, selectedItem.alt_text_hi || selectedItem.title_hi, selectedItem.alt_text_en || selectedItem.title_en)} className="max-h-[70vh] w-full object-contain" />}
            {selectedItem.video_url && <a href={selectedItem.video_url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-primary">{textFor(locale, "वीडियो खोलें", "Open video")}</a>}
          </DialogContent>
        )}
      </Dialog>
    </SiteFrame>
  );
}