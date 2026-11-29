import { createFileRoute } from "@tanstack/react-router";
import { textFor, useLocale } from "@/components/locale-provider";
import { AuthorPortrait, PageIntro, SiteFrame } from "@/components/site-frame";
import { BookShowcase } from "@/components/book-showcase";
import { buildPageHead, canonicalUrl, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About Sharda Raj | Official Biography & Book",
      description:
        "Official biography of Sharda Raj — born in Powayan, Shahjahanpur, Political Science graduate from Rohilkhand University, former UP SC/ST Commission Member and author of Antah Salila.",
      path: "/about",
      ogType: "profile",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: canonicalUrl("/about"),
        name: "About Sharda Raj | Official Biography",
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    }),
  component: AboutPage,
});

const biographySections = [
  {
    hi: "प्रारंभिक जीवन और पृष्ठभूमि",
    en: "Early Life & Background",
    bodyHi: "शारदा राज का जन्म 7 जनवरी 1972 को पुवायाँ, शाहजहाँपुर (उत्तर प्रदेश) में हुआ।",
    bodyEn: "Sharda Raj was born on 7 January 1972 in Powayan, Shahjahanpur, Uttar Pradesh.",
  },
  {
    hi: "शिक्षा",
    en: "Education",
    bodyHi: "उन्होंने वर्ष 2002 में रोहिलखंड विश्वविद्यालय, बरेली से राजनीति विज्ञान में स्नातक की शिक्षा पूर्ण की।",
    bodyEn: "She graduated in Political Science from Rohilkhand University, Bareilly in 2002.",
  },
  {
    hi: "सार्वजनिक जीवन में प्रवेश",
    en: "Entry into Public Life",
    bodyHi:
      "वर्ष 2010 में समाजवादी पार्टी की सदस्यता ग्रहण कर उन्होंने सक्रिय सार्वजनिक और राजनीतिक जीवन की शुरुआत की। समाजवादी पार्टी के आंदोलनों में सहभागिता के दौरान वे 7, 8 एवं 9 मार्च 2011 को जेल गईं, जुलाई 2012 में समाजवादी पार्टी महिला सभा की राष्ट्रीय कार्यकारिणी सदस्य बनीं और लखीमपुर खीरी लोकसभा क्षेत्र के प्रत्याशी के समर्थन में सक्रिय चुनाव प्रचार किया।",
    bodyEn:
      "She joined the Samajwadi Party in 2010, marking the start of her active public and political journey. She went to jail on 7, 8 and 9 March 2011 during Samajwadi Party movements, became a National Executive Member of the Samajwadi Party Mahila Sabha in July 2012, and actively campaigned for the Lok Sabha candidate from Lakhimpur Kheri.",
  },
  {
    hi: "संस्थागत अनुभव",
    en: "Institutional Experience",
    bodyHi:
      "वर्ष 2014 में उन्होंने उत्तर प्रदेश अनुसूचित जाति एवं जनजाति (SC/ST) आयोग की सदस्य के रूप में पदभार संभाला, तथा वर्ष 2016 में जिला योजना समिति, लखीमपुर खीरी की सदस्य रहीं।",
    bodyEn:
      "In 2014, she joined and served as a Member of the Uttar Pradesh SC/ST Commission, and in 2016 she served as a Member of the District Planning Committee (Jila Yojna Samiti), Lakhimpur Kheri.",
  },
  {
    hi: "लेखन एवं विचार",
    en: "Writing & Thought",
    bodyHi:
      "वर्ष 2026 में प्रकाशित अपनी प्रथम पुस्तक ‘अंतःसलिला: सामाजिक न्याय से PDA तक’ में शारदा राज जाति, सत्ता, प्रतिनिधित्व और 2047 के भारत में सामाजिक न्याय की संभावनाओं का विश्लेषण करती हैं।",
    bodyEn:
      "In her first book Antah Salila: Samajik Nyay Se PDA Tak, published in 2026, Sharda Raj examines caste, power, democratic representation and the future of social justice toward India 2047.",
  },
  {
    hi: "दृष्टि और मूल्य",
    en: "Vision & Values",
    bodyHi: "संवैधानिक समानता, नागरिक गरिमा, जनसंवाद और समावेशी विकास उनके सार्वजनिक जीवन के केंद्रीय मूल्य हैं।",
    bodyEn:
      "Constitutional equality, citizen dignity, public dialogue and inclusive development form the core values of her public life.",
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
