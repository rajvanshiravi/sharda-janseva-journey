import { createFileRoute } from "@tanstack/react-router";
import { textFor, useLocale } from "@/components/locale-provider";
import { PageIntro, PortraitPlaceholder, SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Sharda Raj | Official Biography" },
    { name: "description", content: "An official biography of Sharda Raj, with verified background, education and public-life details." },
    { property: "og:title", content: "About Sharda Raj | Official Biography" },
    { property: "og:description", content: "Verified background, education and public-life information about Sharda Raj." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

const biographySections = [
  { hi: "प्रारंभिक जीवन और पृष्ठभूमि", en: "Early Life & Background", bodyHi: "इस अनुभाग में पुष्टि किए गए पारिवारिक और सामाजिक संदर्भ प्रकाशित किए जाएँगे।", bodyEn: "Verified background and formative context will be published in this section." },
  { hi: "शिक्षा", en: "Education", bodyHi: "शैक्षणिक संस्थान, विषय और योग्यताएँ आधिकारिक पुष्टि के बाद जोड़ी जाएँगी।", bodyEn: "Institutions, fields of study and qualifications will be added after official confirmation." },
  { hi: "सार्वजनिक जीवन में प्रवेश", en: "Entry into Public Life", bodyHi: "सार्वजनिक जीवन से जुड़े आरंभिक पड़ाव पुष्टि के बाद साझा किए जाएँगे।", bodyEn: "Early milestones in public life will be shared once confirmed." },
  { hi: "संस्थागत अनुभव", en: "Institutional Experience", bodyHi: "संस्थागत दायित्वों और नियुक्तियों का विवरण सत्यापित होने पर प्रकाशित होगा।", bodyEn: "Institutional responsibilities and appointments will be listed once verified." },
  { hi: "सामाजिक सहभागिता", en: "Social Engagement", bodyHi: "सामाजिक कार्य और जनसहभागिता से जुड़ी प्रमाणित जानकारी यहाँ दी जाएगी।", bodyEn: "Verified information about social work and public engagement will be presented here." },
  { hi: "दृष्टि और मूल्य", en: "Vision & Values", bodyHi: "यह अनुभाग शारदा राज के स्वीकृत सार्वजनिक संदेश और मूल्यों को संकलित करेगा।", bodyEn: "This section will bring together Sharda Raj's approved public message and values." },
];

function AboutPage() {
  const { locale } = useLocale();
  return (
    <SiteFrame>
      <PageIntro eyebrow={textFor(locale, "जीवन परिचय", "Biography")} title={textFor(locale, "शारदा राज का परिचय", "About Sharda Raj")} description={textFor(locale, "एक विस्तृत परिचय — तथ्य, अनुभव और सार्वजनिक जीवन के सत्यापित पड़ावों के साथ।", "A considered biography grounded in verified facts, experience and milestones in public life.")} />
      <section className="site-container grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
        <PortraitPlaceholder label={textFor(locale, "आधिकारिक चित्र शीघ्र जोड़ा जाएगा", "Official portrait to be added")} className="min-h-[320px] sm:min-h-[470px]" />
        <div className="max-w-3xl self-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "सार्वजनिक नेतृत्व", "Public Leadership")}</p>
          <h2 className="font-hindi text-3xl font-bold leading-tight sm:text-4xl">{textFor(locale, "जनता के साथ संवाद और जनहित के प्रति प्रतिबद्धता।", "A commitment to public engagement and the common good.")}</h2>
          <p className="mt-6 font-hindi text-lg leading-8 text-muted-foreground">
            {textFor(locale, "यह परिचय आधिकारिक जानकारी और स्वीकृत सामग्री के आधार पर तैयार किया जा रहा है। शैक्षणिक पृष्ठभूमि, संस्थागत अनुभव और सामाजिक सहभागिता से जुड़े तथ्य पुष्टि के बाद जोड़े जाएँगे।", "This biography is being prepared from official information and approved material. Details about education, institutional experience and social engagement will be added after confirmation.")}
          </p>
          <p className="mt-5 border-l-2 border-primary pl-4 text-sm leading-6 text-muted-foreground">
            {textFor(locale, "कोई अपुष्ट पद, तारीख या उपलब्धि प्रकाशित नहीं की जाएगी।", "No unverified designation, date or achievement will be published.")}
          </p>
        </div>
      </section>
      <section className="border-y border-border bg-card">
        <div className="site-container py-12 sm:py-16 lg:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "जीवन के अध्याय", "Chapters")}</p>
            <h2 className="font-hindi text-3xl font-bold sm:text-4xl">{textFor(locale, "सार्वजनिक जीवन के पहलू", "Dimensions of Public Life")}</h2>
          </div>
          <div className="grid gap-x-12 md:grid-cols-2">
            {biographySections.map((section, index) => (
              <article key={section.en} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-border py-6">
                <span className="pt-1 text-xs tabular-nums text-primary">0{index + 1}</span>
                <div>
                  <h3 className="font-hindi text-xl font-bold">{textFor(locale, section.hi, section.en)}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{textFor(locale, section.bodyHi, section.bodyEn)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}