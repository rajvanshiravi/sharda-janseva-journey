import { createFileRoute } from "@tanstack/react-router";
import { textFor, useLocale } from "@/components/locale-provider";
import { PageIntro, SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Sharda Raj" },
      {
        name: "description",
        content: "Privacy information for visitors to the official website of Sharda Raj.",
      },
      { property: "og:title", content: "Privacy Policy | Sharda Raj" },
      {
        property: "og:description",
        content: "How information is handled on the official website of Sharda Raj.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

const privacySections = [
  {
    hi: "जानकारी का उपयोग",
    en: "Use of information",
    bodyHi:
      "यह वेबसाइट सार्वजनिक जानकारी, आधिकारिक अपडेट और जनसंवाद के लिए है। संपर्क सुविधा सक्रिय होने पर, जमा किए गए संदेश केवल उत्तर देने और सार्वजनिक संवाद संभालने के लिए उपयोग किए जाएँगे।",
    bodyEn:
      "This website provides public information, official updates and public dialogue. When the contact feature is active, submitted messages will be used to respond and manage public enquiries.",
  },
  {
    hi: "जानकारी साझा करना",
    en: "Sharing information",
    bodyHi:
      "संदेशों में दी गई निजी जानकारी सार्वजनिक रूप से प्रकाशित नहीं की जाएगी। कानूनी आवश्यकता के अतिरिक्त इसे अनावश्यक रूप से साझा नहीं किया जाएगा।",
    bodyEn:
      "Personal information provided in messages will not be published publicly and will not be shared unnecessarily, except where required by law.",
  },
  {
    hi: "सुरक्षा और संरक्षण",
    en: "Security and retention",
    bodyHi:
      "उचित सुरक्षा उपाय अपनाए जाएँगे। संदेशों को केवल आवश्यक अवधि तक रखा जाएगा और उसके बाद सुरक्षित रूप से हटाया जाएगा।",
    bodyEn:
      "Reasonable safeguards will be used. Enquiries will be retained only as long as needed and securely removed afterward.",
  },
  {
    hi: "इस नीति में बदलाव",
    en: "Policy updates",
    bodyHi: "गोपनीयता नीति में बदलाव होने पर संशोधित जानकारी इसी पृष्ठ पर प्रकाशित की जाएगी।",
    bodyEn: "Changes to this privacy policy will be published on this page.",
  },
];

function PrivacyPage() {
  const { locale } = useLocale();
  return (
    <SiteFrame>
      <PageIntro
        eyebrow={textFor(locale, "वेबसाइट जानकारी", "Website information")}
        title={textFor(locale, "गोपनीयता नीति", "Privacy Policy")}
        description={textFor(
          locale,
          "इस वेबसाइट पर साझा की गई जानकारी और संदेशों के प्रबंधन के बारे में।",
          "How information and messages shared on this website are handled.",
        )}
      />
      <section className="site-container max-w-4xl py-10 sm:py-14 lg:py-16">
        <p className="border-l-2 border-primary pl-4 text-sm leading-6 text-muted-foreground">
          {textFor(
            locale,
            "संपर्क फॉर्म के माध्यम से भेजे गए संदेश निजी रखे जाते हैं और सार्वजनिक रूप से प्रकाशित नहीं किए जाएँगे।",
            "Messages submitted through the contact form are kept private and will not be published publicly.",
          )}
        </p>
        <div className="mt-6">
          {privacySections.map((section, index) => (
            <article
              key={section.en}
              className="grid gap-2 border-t border-border py-6 sm:grid-cols-[3rem_1fr] sm:gap-5"
            >
              <span className="text-xs tabular-nums text-primary">0{index + 1}</span>
              <div>
                <h2 className="font-hindi text-xl font-bold">
                  {textFor(locale, section.hi, section.en)}
                </h2>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {textFor(locale, section.bodyHi, section.bodyEn)}
                </p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 border-t border-border pt-6 text-sm text-muted-foreground">
          {textFor(
            locale,
            "गोपनीयता से जुड़े प्रश्नों के लिए आधिकारिक ईमेल: ",
            "For privacy enquiries, write to: ",
          )}
          <a
            href="mailto:contact@shardaraj.in"
            className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
          >
            contact@shardaraj.in
          </a>
        </p>
      </section>
    </SiteFrame>
  );
}
