import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Image, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, PageIntro, SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/gallery")({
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
  const [activeTab, setActiveTab] = useState("photographs");
  const selected = tabs.find((tab) => tab.id === activeTab);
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
        <div className="grid gap-6 py-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex min-h-64 flex-col justify-end border border-border bg-secondary/60 p-6 sm:min-h-80 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "आधिकारिक मीडिया", "Official media")}</p>
            <p className="mt-3 font-hindi text-2xl font-bold">{textFor(locale, "प्रामाणिक दृश्य सामग्री प्रतीक्षित है", "Authentic media is being prepared")}</p>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{textFor(locale, "तस्वीरें और वीडियो कैप्शन, तारीख और संदर्भ की पुष्टि के बाद जोड़े जाएँगे।", "Photographs and videos will be added with verified captions, dates and context.")}</p>
          </div>
          <div className="border-l border-border pl-6 sm:pl-8">
            <EditorialEmpty title={textFor(locale, `अभी ${selected?.hi ?? "मीडिया"} उपलब्ध नहीं`, `No ${selected?.en?.toLowerCase() ?? "media"} available yet`)}
              description={textFor(locale, "नागरिकों की निजता और सहमति का ध्यान रखते हुए ही मीडिया प्रकाशित होगा।", "Media will be published with care for citizens' privacy and consent.")} />
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}