import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textFor, useLocale } from "@/components/locale-provider";
import { PageIntro, SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact | Sharda Raj" },
    { name: "description", content: "Contact the official office of Sharda Raj for public-interest questions, suggestions and dialogue." },
    { property: "og:title", content: "Contact | Sharda Raj" },
    { property: "og:description", content: "Official contact information for public-interest questions and dialogue." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});

function ContactPage() {
  const { locale } = useLocale();
  const detail = textFor(locale, "आधिकारिक विवरण की पुष्टि के बाद प्रकाशित होगा।", "Official details will be published after confirmation.");
  return (
    <SiteFrame>
      <PageIntro eyebrow={textFor(locale, "जनसंवाद", "Public Dialogue")} title={textFor(locale, "आपकी बात, हमारा संवाद।", "Your voice. A conversation that matters.")}
        description={textFor(locale, "जनहित से जुड़े सुझाव, प्रश्न एवं संवाद के लिए संपर्क करें।", "For suggestions, questions and dialogue related to the public interest, please get in touch.")} />
      <section className="site-container grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "कार्यालय", "Office")}</p>
          <h2 className="font-hindi text-2xl font-bold">{textFor(locale, "आधिकारिक संपर्क", "Official contact")}</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">{textFor(locale, "संपर्क विवरण की पुष्टि लंबित है। कोई अपुष्ट पता या फोन नंबर प्रकाशित नहीं किया जाएगा।", "Official contact details are being confirmed. No unverified address or phone number will be published.")}</p>
          <div className="mt-8 space-y-5 border-t border-border pt-6">
            <ContactDetail icon={MapPin} title={textFor(locale, "कार्यालय का पता", "Office address")} value={detail} />
            <ContactDetail icon={Mail} title={textFor(locale, "आधिकारिक ईमेल", "Official email")} value={detail} />
            <ContactDetail icon={Phone} title={textFor(locale, "आधिकारिक फोन", "Official phone")} value={detail} />
          </div>
        </div>
        <div className="border-y border-border py-8 lg:border-l lg:border-y-0 lg:py-3 lg:pl-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "संदेश", "Enquiries")}</p>
          <h2 className="font-hindi text-2xl font-bold">{textFor(locale, "संपर्क माध्यम तैयार किया जा रहा है", "The enquiry form is being prepared")}</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{textFor(locale, "जनता के संदेश सुरक्षित रूप से स्वीकार किए जा सकें, इसके लिए आधिकारिक संपर्क विवरण और संदेश सुविधा की पुष्टि के बाद यह फॉर्म उपलब्ध होगा।", "This form will open after official contact details and secure message handling are confirmed.")}</p>
          <div className="mt-6 flex items-center gap-2 border-l-2 border-primary pl-4 text-sm text-muted-foreground">
            <span>{textFor(locale, "तब तक, कृपया नवीनतम आधिकारिक जानकारी देखें।", "In the meantime, please see the latest official information.")}</span>
          </div>
          <Button asChild variant="outline" className="mt-6 gap-2">
            <Link to="/news">{textFor(locale, "समाचार कक्ष देखें", "Visit the newsroom")}<ArrowUpRight aria-hidden="true" className="size-4" /></Link>
          </Button>
        </div>
      </section>
    </SiteFrame>
  );
}

function ContactDetail({ icon: Icon, title, value }: { icon: typeof MapPin; title: string; value: string }) {
  return (
    <div className="flex gap-4">
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.7} />
      <div><p className="text-sm font-semibold">{title}</p><p className="mt-1 text-sm leading-6 text-muted-foreground">{value}</p></div>
    </div>
  );
}