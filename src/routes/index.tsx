import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HeartHandshake, Landmark, Megaphone, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, PortraitPlaceholder, SectionHeading, SiteFrame, TextLink } from "@/components/site-frame";
import { homepageContentQuery } from "@/lib/public-content";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(homepageContentQuery),
  head: () => ({
    meta: [
      { title: "Sharda Raj | Public Service & Social Justice" },
      { name: "description", content: "The official website of Sharda Raj: public service, social justice, public welfare and engagement in Uttar Pradesh." },
      { property: "og:title", content: "Sharda Raj | Public Service & Social Justice" },
      { property: "og:description", content: "जनसेवा • सामाजिक न्याय • जनहित — Public Service • Social Justice • Public Welfare." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const serviceAreas = [
  { icon: Landmark, hi: "सामाजिक न्याय", en: "Social Justice", descHi: "समानता, गरिमा और न्याय के मूल्यों से जुड़े विषय।", descEn: "Issues shaped by the values of equality, dignity and justice." },
  { icon: UsersRound, hi: "महिला सशक्तिकरण", en: "Women's Empowerment", descHi: "महिलाओं की भागीदारी और अवसरों पर केंद्रित संवाद।", descEn: "Dialogue focused on women's participation and opportunity." },
  { icon: HeartHandshake, hi: "जनकल्याण", en: "Public Welfare", descHi: "जनहित और कल्याण से जुड़े विषयों पर सार्वजनिक संवाद।", descEn: "Public dialogue around welfare and the common good." },
  { icon: Megaphone, hi: "सामाजिक जागरूकता", en: "Social Awareness", descHi: "समाज में जागरूकता और सकारात्मक भागीदारी को बढ़ावा।", descEn: "Encouraging awareness and constructive participation." },
];

function HomePage() {
  const { locale } = useLocale();
  const home = Route.useLoaderData();
  const isHindi = locale === "hi";

  return (
    <SiteFrame>
      <section className="site-container grid items-center gap-8 py-8 sm:py-12 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
        <div className="order-2 max-w-2xl lg:order-1">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-primary">PUBLIC LEADERSHIP <span className="mx-2 text-muted-foreground">|</span> UTTAR PRADESH</p>
          <h1 className={`max-w-2xl text-5xl font-bold sm:text-6xl lg:text-7xl ${isHindi ? "editorial-display" : "english-display"}`}>
            {textFor(locale, "जनता से जुड़ाव, जनसेवा का संकल्प।", "Connected with People. Committed to Public Service.")}
          </h1>
          <p className="mt-6 max-w-xl font-hindi text-lg leading-8 text-muted-foreground sm:text-xl">
            {textFor(locale, "सामाजिक न्याय, जनकल्याण और समाज के समावेशी विकास के प्रति प्रतिबद्ध सार्वजनिक जीवन।", "A public journey shaped by social engagement, public welfare and a commitment to inclusive development.")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="gap-2">
              <Link to="/public-journey">{textFor(locale, "जीवन परिचय", "Know Her Journey")}<ArrowRight aria-hidden="true" className="size-4" /></Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/public-service">{textFor(locale, "सार्वजनिक कार्य", "Public Work")}</Link>
            </Button>
          </div>
          <div className="mt-11 border-l-2 border-primary pl-4">
            <p className="font-hindi text-lg font-semibold">जनसेवा • सामाजिक न्याय • जनहित</p>
            <p className="mt-1 text-sm text-muted-foreground">Public Service • Social Justice • Public Welfare</p>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <PortraitPlaceholder
            label={textFor(locale, "आधिकारिक चित्र शीघ्र जोड़ा जाएगा", "Official portrait to be added")}
            className="min-h-[350px] sm:min-h-[470px] lg:min-h-[550px]"
          />
          <p className="mt-3 text-xs text-muted-foreground">{textFor(locale, "वास्तविक आधिकारिक तस्वीर की प्रतीक्षा में", "Awaiting an authentic official photograph")}</p>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="site-container grid gap-9 py-14 sm:py-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:py-20">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "परिचय", "Introduction")}</p>
            <h2 className="font-hindi text-3xl font-bold sm:text-4xl">{textFor(locale, "शारदा राज का परिचय", "About Sharda Raj")}</h2>
          </div>
          <div className="max-w-3xl">
            <p className="font-hindi text-lg leading-8 text-muted-foreground">
              {textFor(locale, "यह आधिकारिक मंच शारदा राज के सार्वजनिक जीवन, जनसंवाद और जनहित से जुड़े कार्यों का विश्वसनीय परिचय प्रस्तुत करेगा।", "This official platform will share a considered account of Sharda Raj's public life, public engagement and work related to the common good.")}
            </p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              {textFor(locale, "जीवनी और संस्थागत अनुभव से जुड़े विवरण अंतिम पुष्टि के बाद प्रकाशित किए जाएँगे।", "Biographical and institutional details will be published after final verification.")}
            </p>
            <div className="mt-7"><TextLink to="/about">{textFor(locale, "पूरा परिचय पढ़ें", "Read Full Biography")}</TextLink></div>
          </div>
        </div>
      </section>

      <section className="site-container py-14 sm:py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow={textFor(locale, "सार्वजनिक जीवन", "Public Life")} title={textFor(locale, "जनसेवा की यात्रा", "A Public Journey")} description={textFor(locale, "महत्वपूर्ण पड़ाव सत्यापित जानकारी के साथ क्रमवार साझा किए जाएँगे।", "Verified milestones will be shared here in chronological order.")} />
          <div className="mb-8"><TextLink to="/public-journey">{textFor(locale, "पूरी यात्रा देखें", "View the full journey")}</TextLink></div>
        </div>
        {home.timeline.length ? (
          <div className="grid gap-5 border-t border-border pt-5 md:grid-cols-3">
            {home.timeline.map((milestone) => (
              <article key={milestone.id} className="border-l border-primary/40 pl-5">
                <p className="text-sm font-semibold tabular-nums text-primary">{milestone.year}</p>
                <h3 className="mt-2 font-hindi text-xl font-bold">{textFor(locale, milestone.title_hi, milestone.title_en)}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{textFor(locale, milestone.description_hi, milestone.description_en)}</p>
              </article>
            ))}
          </div>
        ) : (
          <EditorialEmpty title={textFor(locale, "सत्यापित पड़ाव शीघ्र प्रकाशित होंगे", "Verified milestones will be published here")}
            description={textFor(locale, "तिथियाँ, दायित्व और सार्वजनिक उपलब्धियाँ पुष्टि के बाद ही जोड़ी जाएँगी।", "Dates, responsibilities and milestones will appear only after verification.")} />
        )}
      </section>

      <section className="border-y border-border bg-secondary/60">
        <div className="site-container py-14 sm:py-16 lg:py-20">
          <SectionHeading eyebrow={textFor(locale, "कार्य के क्षेत्र", "Areas of Public Service")} title={textFor(locale, "जनहित के विषय", "Issues in the Public Interest")} description={textFor(locale, "इन क्षेत्रों में संवाद, दृष्टिकोण और सार्वजनिक गतिविधियों की जानकारी साझा की जाएगी।", "This space will bring together perspectives and public engagement across these areas.")} />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <Link key={area.en} to="/public-service" className="group flex min-h-56 flex-col border border-border bg-background p-5 transition-colors hover:border-primary/40 sm:p-6">
                  <div className="flex items-center justify-between">
                    <Icon aria-hidden="true" className="size-6 text-primary" strokeWidth={1.6} />
                    <span className="text-xs tabular-nums text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 font-hindi text-xl font-bold">{textFor(locale, area.hi, area.en)}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{textFor(locale, area.descHi, area.descEn)}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-semibold text-primary">{textFor(locale, "और जानें", "Read more")}<ArrowRight aria-hidden="true" className="size-3 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="site-container grid gap-8 py-14 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
        <div>
          <SectionHeading eyebrow={textFor(locale, "जनसंवाद", "Public Connect")} title={textFor(locale, "जनता के बीच, जनता के साथ", "Among the People, Alongside the People")} description={textFor(locale, "सार्वजनिक मुलाकातों और गतिविधियों की तस्वीरें सत्यापित विवरण के साथ यहाँ साझा की जाएँगी।", "Photographs from public meetings and activities will be shared with verified context.")} />
          <TextLink to="/public-connect">{textFor(locale, "सार्वजनिक संवाद देखें", "Explore public engagement")}</TextLink>
        </div>
        <div className="border-l border-border pl-6 sm:pl-8">
          <EditorialEmpty title={textFor(locale, "प्रामाणिक तस्वीरें प्रतीक्षित हैं", "Authentic photographs are being prepared")}
            description={textFor(locale, "नागरिकों की निजता और सहमति का सम्मान करते हुए ही मीडिया प्रकाशित किया जाएगा।", "Media will be published with respect for citizens' privacy and consent.")} />
          <div className="mt-5"><TextLink to="/gallery">{textFor(locale, "पूरी गैलरी देखें", "View all gallery")}</TextLink></div>
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="site-container grid gap-8 py-14 sm:py-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 lg:py-20">
          <div>
            <SectionHeading eyebrow={textFor(locale, "समाचार कक्ष", "Newsroom")} title={textFor(locale, "नवीनतम अपडेट", "Latest Updates")} description={textFor(locale, "प्रकाशित समाचार और आधिकारिक वक्तव्य यहाँ उपलब्ध होंगे।", "Published news and official statements will appear here.")} />
            <TextLink to="/news">{textFor(locale, "समाचार कक्ष देखें", "Visit the newsroom")}</TextLink>
          </div>
          {home.news.length ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {home.news.map((article) => (
                <article key={article.id} className="border border-border bg-background">
                  {article.featured_image ? <img src={article.featured_image} alt={textFor(locale, article.title_hi, article.title_en)} loading="lazy" className="aspect-[16/9] w-full object-cover" /> : <div className="aspect-[16/9] border-b border-border bg-secondary/60" aria-hidden="true" />}
                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">{article.category.replaceAll("-", " ")}</p>
                    {article.published_at && <time className="mt-2 block text-xs text-muted-foreground" dateTime={article.published_at}>{new Date(article.published_at).toLocaleDateString(locale === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>}
                    <h3 className="mt-3 font-hindi text-xl font-bold leading-snug">{textFor(locale, article.title_hi, article.title_en)}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{textFor(locale, article.excerpt_hi, article.excerpt_en)}</p>
                    <div className="mt-4"><Link to="/news/$slug" params={{ slug: article.slug }} className="text-sm font-semibold text-primary">{textFor(locale, "पूरा पढ़ें", "Read more")} <span aria-hidden="true">→</span></Link></div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EditorialEmpty title={textFor(locale, "अभी कोई समाचार प्रकाशित नहीं है", "No news has been published yet")}
              description={textFor(locale, "यहाँ केवल संपादकीय पुष्टि के बाद प्रकाशित सामग्री दिखाई जाएगी।", "Only editorially verified content will be shown here.")} />
          )}
        </div>
      </section>

      <section className="site-container py-14 sm:py-16 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "सार्वजनिक संदेश", "Public Statement")}</p>
            <h2 className="font-hindi text-3xl font-bold sm:text-4xl">{textFor(locale, "जनहित में स्पष्ट और जिम्मेदार संवाद।", "Clear and responsible dialogue in the public interest.")}</h2>
          </div>
          {home.statements[0] ? (
            <blockquote className="border-l-2 border-primary pl-6 py-2">
              <p className="font-hindi text-2xl font-semibold leading-relaxed">{textFor(locale, home.statements[0].content_hi, home.statements[0].content_en)}</p>
              {(home.statements[0].title_hi || home.statements[0].title_en) && <cite className="mt-5 block text-sm not-italic text-muted-foreground">{textFor(locale, home.statements[0].title_hi, home.statements[0].title_en)}</cite>}
            </blockquote>
          ) : (
            <EditorialEmpty title={textFor(locale, "कोई वक्तव्य प्रकाशित नहीं है", "No statement is currently published")}
              description={textFor(locale, "प्रकाशित संदेश केवल आधिकारिक स्वीकृति के बाद यहाँ दिखेंगे।", "Officially approved messages will be displayed here once available.")} />
          )}
        </div>
      </section>

      <section className="bg-brand-dark-red text-primary-foreground">
        <div className="site-container flex flex-col gap-6 py-12 sm:py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-hindi text-3xl font-bold">{textFor(locale, "आपकी बात, हमारा संवाद।", "Your voice. A conversation that matters.")}</p>
            <p className="mt-3 max-w-xl font-hindi leading-7 opacity-85">{textFor(locale, "जनहित से जुड़े सुझाव, प्रश्न एवं संवाद के लिए संपर्क करें।", "For suggestions, questions and dialogue related to the public interest, please get in touch.")}</p>
          </div>
          <Button asChild variant="secondary" className="w-fit gap-2">
            <Link to="/contact">{textFor(locale, "संपर्क करें", "Get in touch")}<ArrowRight aria-hidden="true" className="size-4" /></Link>
          </Button>
        </div>
      </section>
    </SiteFrame>
  );
}