import { createFileRoute } from "@tanstack/react-router";
import { textFor, useLocale } from "@/components/locale-provider";
import { AuthorPortrait, PageIntro, SiteFrame } from "@/components/site-frame";
import { BookShowcase } from "@/components/book-showcase";
import { buildPageHead, canonicalUrl, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: "About Sharda Raj | Official Biography & Books",
      description:
        "Official biography of Sharda Raj — social worker, writer, former Member of the Uttar Pradesh SC/ST Commission, and author of 'The Pasi' and 'Antah Salila: Samajik Nyay Se PDA Tak'.",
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
      "शारदा राज ऐतिहासिक प्रलेखन को सामाजिक जागरूकता और बौद्धिक सशक्तिकरण का महत्वपूर्ण माध्यम मानती हैं। अपनी पुस्तकों ‘द पासी: भारत के एक मूलनिवासी समुदाय की मानवशास्त्रीय यात्रा’ (अंग्रेजी अनुवाद: रवि राजवंशी) तथा ‘अंतःसलिला: सामाजिक न्याय से PDA तक’ के माध्यम से वे सामुदायिक इतिहास, सांस्कृतिक परंपराओं, जाति, प्रतिनिधित्व और 2047 के भारत में सामाजिक न्याय की संभावनाओं का विश्लेषण करती हैं।",
    bodyEn:
      "Sharda Raj views historical documentation as an important instrument of social awareness and intellectual empowerment. Through her books 'The Pasi: An Anthropological Journey of an Indigenous Community in India' (English translation by Ravi Rajvanshi) and 'Antah Salila: Samajik Nyay Se PDA Tak', she explores community history, cultural heritage, social transformation, democratic representation and social justice toward India 2047.",
  },
  {
    hi: "दृष्टि और मूल्य",
    en: "Vision & Values",
    bodyHi:
      "संवैधानिक समानता, ऐतिहासिक जागरूकता, संतुलित व्याख्या, विविध दृष्टिकोणों का सम्मान और कम प्रतिनिधित्व वाले इतिहास की व्यापक स्वीकृति उनके सार्वजनिक जीवन व लेखन के केंद्रीय मूल्य हैं।",
    bodyEn:
      "Constitutional equality, dignity, historical awareness, balanced interpretation, respect for diverse perspectives and greater recognition of underrepresented histories form the core values of her public life and writing.",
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
            {textFor(locale, "लेखिका परिचय", "About the Author")}
          </p>
          <h2
            className={`text-3xl font-bold leading-tight sm:text-4xl ${isHindi ? "font-hindi" : ""}`}
          >
            {textFor(
              locale,
              "सामाजिक न्याय, ऐतिहासिक प्रलेखन और सामुदायिक गरिमा के प्रति प्रतिबद्धता।",
              "Committed to social justice, historical documentation and community dignity.",
            )}
          </h2>
          <div
            className={`mt-6 space-y-4 text-base leading-7 text-muted-foreground ${isHindi ? "font-hindi text-[1.03rem] leading-8" : ""}`}
          >
            <p>
              {textFor(
                locale,
                "शारदा राज एक समाजसेवी, लेखिका और सार्वजनिक व्यक्तित्व हैं, जिनका कार्य सामाजिक न्याय, सामुदायिक विकास तथा भारतीय समाज के ऐतिहासिक रूप से वंचित वर्गों के उत्थान से गहराई से जुड़ा रहा है। वे उत्तर प्रदेश अनुसूचित जाति एवं जनजाति आयोग की पूर्व सदस्य रही हैं, जहाँ उनकी सार्वजनिक सहभागिता सामाजिक प्रतिनिधित्व, समानता और संवैधानिक मूल्यों के प्रति दीर्घकालिक प्रतिबद्धता को दर्शाती है।",
                "Sharda Raj is a social worker, writer, and public figure whose work has been closely associated with social justice, community development, and the advancement of historically marginalized sections of Indian society. She is a former Member of the Uttar Pradesh Scheduled Castes and Scheduled Tribes Commission, where her public engagement reflected a longstanding commitment to social representation, equality, and constitutional values.",
              )}
            </p>
            <p>
              {textFor(
                locale,
                "वंचित समुदायों के इतिहास, पहचान और सांस्कृतिक विरासत में गहरी रुचि रखने वाली शारदा राज ऐतिहासिक प्रलेखन को सामाजिक जागरूकता और बौद्धिक सशक्तिकरण का महत्वपूर्ण माध्यम मानती हैं। उत्तर प्रदेश के समृद्ध और जटिल सामाजिक इतिहास से जुड़ी उनकी जमीनी समझ उन समुदायों के जीवित अनुभवों, परंपराओं और आकांक्षाओं को सामने लाती है जिन्हें मुख्यधारा के ऐतिहासिक आख्यानों में प्रायः सीमित स्थान मिला है।",
                "With a deep interest in the history, identity, and cultural heritage of marginalized communities, Sharda Raj views historical documentation as an important instrument of social awareness and intellectual empowerment. Coming from Uttar Pradesh, a region with a rich and complex social history, she brings a grounded understanding of the lived experiences, traditions, and aspirations of communities whose contributions have often received limited attention in mainstream historical narratives.",
              )}
            </p>
            <p>
              {textFor(
                locale,
                "उनका लेखन समुदायों की ऐतिहासिक यात्रा, सामाजिक रूपांतरण, सांस्कृतिक परंपराओं और भारतीय सभ्यता के व्यापक ढाँचे में उनके स्थान को गरिमा, संतुलित व्याख्या और विविध दृष्टिकोणों के सम्मान के साथ प्रस्तुत करता है।",
                "Her writing reflects an interest in exploring the historical journey of communities, their social transformations, cultural traditions, and place within the broader framework of Indian civilization—approaching these subjects with dignity, historical awareness, balanced interpretation, and respect for diverse perspectives.",
              )}
            </p>
          </div>
          <p
            className={`mt-5 border-l-2 border-primary pl-4 text-sm leading-6 text-foreground ${isHindi ? "font-hindi" : ""}`}
          >
            {textFor(
              locale,
              "‘द पासी’ सामुदायिक इतिहास के संरक्षण, पहचान व सामाजिक रूपांतरण के प्रश्नों की पड़ताल तथा भारत में ऐतिहासिक प्रतिनिधित्व, गरिमा और सामाजिक समानता पर व्यापक विमर्श के प्रति उनकी प्रतिबद्धता का प्रतीक है।",
              "THE PASI represents her commitment to preserving community history, examining questions of identity and social transformation, and contributing to a broader conversation about historical representation, dignity, and social equality in India.",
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
