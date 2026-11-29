import { createFileRoute } from "@tanstack/react-router";
import { textFor, useLocale } from "@/components/locale-provider";
import { AuthorPortrait, PageIntro, SiteFrame } from "@/components/site-frame";
import { BookShowcase } from "@/components/book-showcase";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Sharda Raj | Official Biography" },
      {
        name: "description",
        content:
          "An official biography of Sharda Raj, author of Antah Salila: Samajik Nyay Se PDA Tak, with verified background, education and public-life details.",
      },
      { property: "og:title", content: "About Sharda Raj | Official Biography" },
      {
        property: "og:description",
        content: "Verified background, literary work and public-life information about Sharda Raj.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const biographySections = [
  {
    hi: "प्रारंभिक जीवन और पृष्ठभूमि",
    en: "Early Life & Background",
    bodyHi: "इस अनुभाग में पुष्टि किए गए पारिवारिक और सामाजिक संदर्भ प्रकाशित किए जाएँगे।",
    bodyEn: "Verified background and formative context will be published in this section.",
  },
  {
    hi: "शिक्षा",
    en: "Education",
    bodyHi: "शैक्षणिक संस्थान, विषय और योग्यताएँ आधिकारिक पुष्टि के बाद जोड़ी जाएँगी।",
    bodyEn:
      "Institutions, fields of study and qualifications will be added after official confirmation.",
  },
  {
    hi: "सार्वजनिक जीवन में प्रवेश",
    en: "Entry into Public Life",
    bodyHi: "सार्वजनिक जीवन से जुड़े आरंभिक पड़ाव पुष्टि के बाद साझा किए जाएँगे।",
    bodyEn: "Early milestones in public life will be shared once confirmed.",
  },
  {
    hi: "संस्थागत अनुभव",
    en: "Institutional Experience",
    bodyHi: "संस्थागत दायित्वों और नियुक्तियों का विवरण सत्यापित होने पर प्रकाशित होगा।",
    bodyEn: "Institutional responsibilities and appointments will be listed once verified.",
  },
  {
    hi: "लेखन एवं विचार",
    en: "Writing & Thought",
    bodyHi:
      "शारदा राज अपनी पुस्तक ‘अंतःसलिला: सामाजिक न्याय से PDA तक’ में जाति, सत्ता, प्रतिनिधित्व और 2047 के भारत में सामाजिक न्याय की संभावनाओं का विश्लेषण करती हैं।",
    bodyEn:
      "In her book Antah Salila: Samajik Nyay Se PDA Tak, Sharda Raj examines caste, power, democratic representation and the future of social justice toward India 2047.",
  },
  {
    hi: "दृष्टि और मूल्य",
    en: "Vision & Values",
    bodyHi: "यह अनुभाग शारदा राज के स्वीकृत सार्वजनिक संदेश और मूल्यों को संकलित करेगा।",
    bodyEn: "This section will bring together Sharda Raj's approved public message and values.",
  },
];

function AboutPage() {
  const { locale } = useLocale();
  const isHindi = locale === "hi";
  return (
    <SiteFrame>
      <PageIntro
        eyebrow={textFor(locale, "जीवन परिचय", "Biography")}
        title={textFor(locale, "शारदा राज का परिचय", "About Sharda Raj")}
        description={textFor(
          locale,
          "एक विस्तृत परिचय — तथ्य, लेखन और सार्वजनिक जीवन के सत्यापित पड़ावों के साथ।",
          "A considered biography grounded in verified facts, writing and milestones in public life.",
        )}
      />
      <section className="site-container grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
        <AuthorPortrait
          alt={textFor(locale, "शारदा राज का आधिकारिक चित्र", "Official portrait of Sharda Raj")}
          className="mx-auto max-w-md lg:max-w-none"
        />
        <div className="max-w-3xl self-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {textFor(locale, "लेखिका एवं सार्वजनिक नेतृत्व", "Author & Public Leadership")}
          </p>
          <h2
            className={`text-3xl font-bold leading-tight sm:text-4xl ${isHindi ? "font-hindi" : ""}`}
          >
            {textFor(
              locale,
              "जनता के साथ संवाद और जनहित के प्रति प्रतिबद्धता।",
              "A commitment to public engagement and the common good.",
            )}
          </h2>
          <p
            className={`mt-6 text-lg leading-8 text-muted-foreground ${isHindi ? "font-hindi" : ""}`}
          >
            {textFor(
              locale,
              "यह परिचय आधिकारिक जानकारी और स्वीकृत सामग्री के आधार पर तैयार किया जा रहा है। अपनी पुस्तक ‘अंतःसलिला: सामाजिक न्याय से PDA तक’ के माध्यम से शारदा राज भारतीय लोकतंत्र में समानता, प्रतिनिधित्व, सामाजिक न्याय और नागरिक गरिमा के प्रश्नों को सामने रखती हैं।",
              "This biography is grounded in official information and approved material. Through her book Antah Salila: Samajik Nyay Se PDA Tak, Sharda Raj engages deeply with questions of equality, representation, social justice and citizen dignity in Indian democracy.",
            )}
          </p>
          <p className="mt-5 border-l-2 border-primary pl-4 text-sm leading-6 text-muted-foreground">
            {textFor(
              locale,
              "कोई अपुष्ट पद, तारीख या उपलब्धि प्रकाशित नहीं की जाएगी।",
              "No unverified designation, date or achievement will be published.",
            )}
          </p>
        </div>
      </section>
      <section className="border-t border-border bg-card">
        <div className="site-container py-12 sm:py-16 lg:py-20">
          <BookShowcase />
        </div>
      </section>
      <section className="border-y border-border bg-background">
        <div className="site-container py-12 sm:py-16 lg:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {textFor(locale, "जीवन के अध्याय", "Chapters")}
            </p>
            <h2 className="font-hindi text-3xl font-bold sm:text-4xl">
              {textFor(locale, "सार्वजनिक जीवन के पहलू", "Dimensions of Public Life")}
            </h2>
          </div>
          <div className="grid gap-x-12 md:grid-cols-2">
            {biographySections.map((section, index) => (
              <article
                key={section.en}
                className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-border py-6"
              >
                <span className="pt-1 text-xs tabular-nums text-primary">0{index + 1}</span>
                <div>
                  <h3 className="font-hindi text-xl font-bold">
                    {textFor(locale, section.hi, section.en)}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {textFor(locale, section.bodyHi, section.bodyEn)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
