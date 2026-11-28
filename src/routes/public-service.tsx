import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, GraduationCap, HeartHandshake, Landmark, Megaphone, UsersRound } from "lucide-react";
import { textFor, useLocale } from "@/components/locale-provider";
import { PageIntro, SiteFrame } from "@/components/site-frame";
import { publicInitiativesQuery } from "@/lib/public-content";

export const Route = createFileRoute("/public-service")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publicInitiativesQuery),
  head: () => ({ meta: [
    { title: "Public Service | Sharda Raj" },
    { name: "description", content: "Explore the public-interest themes that shape Sharda Raj's platform for dialogue and engagement." },
    { property: "og:title", content: "Public Service | Sharda Raj" },
    { property: "og:description", content: "Social justice, women's empowerment, education, welfare and community engagement." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: PublicServicePage,
});

const themes = [
  { icon: Landmark, hi: "सामाजिक न्याय", en: "Social Justice", copyHi: "समानता, गरिमा और अधिकारों से जुड़े मुद्दों पर विचार और संवाद।", copyEn: "Perspectives and dialogue on equality, dignity and rights." },
  { icon: UsersRound, hi: "महिला सशक्तिकरण", en: "Women's Empowerment", copyHi: "महिलाओं की भागीदारी, सम्मान और अवसरों से जुड़े विषय।", copyEn: "Issues around women's participation, dignity and opportunity." },
  { icon: GraduationCap, hi: "शिक्षा और जागरूकता", en: "Education & Awareness", copyHi: "शिक्षा, जागरूकता और जानकारी तक पहुँच पर केंद्रित संवाद।", copyEn: "Dialogue focused on education, awareness and access to information." },
  { icon: HeartHandshake, hi: "जनकल्याण", en: "Public Welfare", copyHi: "जनहित और सामाजिक कल्याण से जुड़े विषयों का साझा मंच।", copyEn: "A shared platform for topics related to public and social welfare." },
  { icon: Megaphone, hi: "सामुदायिक सहभागिता", en: "Community Engagement", copyHi: "समुदायों के साथ संवाद और भागीदारी के अवसर।", copyEn: "Opportunities for dialogue and participation with communities." },
];

function PublicServicePage() {
  const { locale } = useLocale();
  const initiatives = Route.useLoaderData();
  return (
    <SiteFrame>
      <PageIntro eyebrow={textFor(locale, "जनहित के विषय", "Public Interest")}
        title={textFor(locale, "सार्वजनिक सेवा के क्षेत्र", "Areas of Public Service")}
        description={textFor(locale, "सामाजिक न्याय और जनकल्याण से जुड़े विषयों पर विचार, संवाद और सहभागिता।", "A place for perspectives, dialogue and engagement around social justice and public welfare.")} />
      <section className="site-container py-12 sm:py-16 lg:py-20">
        <div className="grid gap-x-12 md:grid-cols-2">
          {themes.map((theme, index) => {
            const Icon = theme.icon;
            return (
              <article key={theme.en} className="grid grid-cols-[3.5rem_1fr] gap-5 border-t border-border py-7 sm:py-9">
                <div className="flex size-12 items-center justify-center border border-primary/25 text-primary"><Icon aria-hidden="true" className="size-5" strokeWidth={1.6} /></div>
                <div>
                  <p className="text-xs tabular-nums text-muted-foreground">0{index + 1}</p>
                  <h2 className="mt-1 font-hindi text-2xl font-bold">{textFor(locale, theme.hi, theme.en)}</h2>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">{textFor(locale, theme.copyHi, theme.copyEn)}</p>
                  <Link to="/public-connect" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {textFor(locale, "जनसंवाद देखें", "Explore public engagement")}<ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 border-l-2 border-primary pl-4 text-sm leading-6 text-muted-foreground">
          {textFor(locale, "यहाँ विषयगत परिचय दिया गया है; किसी परियोजना या उपलब्धि का दावा नहीं किया जा रहा।", "These are thematic areas; no specific project or achievement is being claimed.")}
        </p>
        {initiatives.length > 0 && (
          <div className="mt-12 border-t border-border pt-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "प्रकाशित सामग्री", "Published material")}</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {initiatives.map((item) => (
                <article key={item.id} className="border border-border p-5">
                  {item.image_url && <img src={item.image_url} alt={textFor(locale, item.title_hi, item.title_en)} loading="lazy" className="mb-4 aspect-[16/9] w-full object-cover" />}
                  <h3 className="font-hindi text-xl font-bold">{textFor(locale, item.title_hi, item.title_en)}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{textFor(locale, item.description_hi, item.description_en)}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
    </SiteFrame>
  );
}