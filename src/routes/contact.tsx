import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { textFor, useLocale } from "@/components/locale-provider";
import { PageIntro, SiteFrame } from "@/components/site-frame";
import { MediumIcon, QuoraIcon } from "@/components/social-icons";
import { supabase } from "@/integrations/supabase/client";
import { enquirySchema } from "@/lib/contact-validation";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Sharda Raj" },
      {
        name: "description",
        content:
          "Contact the official office of Sharda Raj for public-interest questions, suggestions and dialogue.",
      },
      { property: "og:title", content: "Contact | Sharda Raj" },
      {
        property: "og:description",
        content: "Official contact information for public-interest questions and dialogue.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { locale } = useLocale();
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const detail = textFor(
    locale,
    "आधिकारिक विवरण की पुष्टि के बाद प्रकाशित होगा।",
    "Official details will be published after confirmation.",
  );

  const submitEnquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (values.website.trim()) {
      setStatus("success");
      return;
    }
    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const { error } = await supabase.from("contact_submissions").insert({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email || null,
      subject: parsed.data.subject,
      message: parsed.data.message,
      website: "",
    });
    if (error) {
      setStatus("error");
      return;
    }
    setValues({ name: "", phone: "", email: "", subject: "", message: "", website: "" });
    setStatus("success");
  };

  const update = (key: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (status !== "idle") setStatus("idle");
  };

  return (
    <SiteFrame>
      <PageIntro
        eyebrow={textFor(locale, "जनसंवाद", "Public Dialogue")}
        title={textFor(locale, "आपकी बात, हमारा संवाद।", "Your voice. A conversation that matters.")}
        description={textFor(
          locale,
          "जनहित से जुड़े सुझाव, प्रश्न एवं संवाद के लिए संपर्क करें।",
          "For suggestions, questions and dialogue related to the public interest, please get in touch.",
        )}
      />
      <section className="site-container grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {textFor(locale, "कार्यालय", "Office")}
          </p>
          <h2 className="font-hindi text-2xl font-bold">
            {textFor(locale, "आधिकारिक संपर्क", "Official contact")}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
            {textFor(
              locale,
              "जनहित से जुड़े संवाद, पाठक पत्राचार और सुझावों के लिए नीचे दिए पते और आधिकारिक ईमेल पर संपर्क करें। फोन नंबर पुष्टि के बाद जोड़ा जाएगा।",
              "Reach out via the official address or email below for public-interest enquiries and reader correspondence. Official phone details will be published once confirmed.",
            )}
          </p>
          <div className="mt-8 space-y-5 border-t border-border pt-6">
            <ContactDetail
              icon={MapPin}
              title={textFor(locale, "कार्यालय का पता", "Office address")}
              value={textFor(
                locale,
                "ग्राम बनियानी, डाकघर जेवन, पुवायाँ, शाहजहाँपुर, उत्तर प्रदेश 242401",
                "Village Baniyani, P.O. Jewan, Powayan, Shahjahanpur, Uttar Pradesh 242401",
              )}
            />
            <ContactDetail
              icon={Mail}
              title={textFor(locale, "आधिकारिक ईमेल", "Official email")}
              value={
                <a
                  href="mailto:contact@shardaraj.in"
                  className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
                >
                  contact@shardaraj.in
                </a>
              }
            />
            <ContactDetail
              icon={Phone}
              title={textFor(locale, "आधिकारिक फोन", "Official phone")}
              value={detail}
            />
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.facebook.com/shardarajpasi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={textFor(locale, "फेसबुक: shardarajpasi", "Facebook: shardarajpasi")}
                title={textFor(locale, "फेसबुक: shardarajpasi", "Facebook: shardarajpasi")}
                className="inline-flex size-10 items-center justify-center rounded-sm border border-border text-primary transition-colors hover:border-primary hover:bg-primary/5"
              >
                <Facebook aria-hidden="true" className="size-4" strokeWidth={1.7} />
              </a>
              <a
                href="https://www.instagram.com/shardarajofficial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={textFor(
                  locale,
                  "इंस्टाग्राम: shardarajofficial",
                  "Instagram: shardarajofficial",
                )}
                title={textFor(
                  locale,
                  "इंस्टाग्राम: shardarajofficial",
                  "Instagram: shardarajofficial",
                )}
                className="inline-flex size-10 items-center justify-center rounded-sm border border-border text-primary transition-colors hover:border-primary hover:bg-primary/5"
              >
                <Instagram aria-hidden="true" className="size-4" strokeWidth={1.7} />
              </a>
              <a
                href="https://medium.com/@shardaraj"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={textFor(locale, "मीडियम: shardaraj", "Medium: shardaraj")}
                title={textFor(locale, "मीडियम: shardaraj", "Medium: shardaraj")}
                className="inline-flex size-10 items-center justify-center rounded-sm border border-border text-primary transition-colors hover:border-primary hover:bg-primary/5"
              >
                <MediumIcon className="size-4" />
              </a>
              <a
                href="https://www.quora.com/profile/Sharda-Raj-2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={textFor(locale, "क्वोरा: Sharda Raj", "Quora: Sharda Raj")}
                title={textFor(locale, "क्वोरा: Sharda Raj", "Quora: Sharda Raj")}
                className="inline-flex size-10 items-center justify-center rounded-sm border border-border text-primary transition-colors hover:border-primary hover:bg-primary/5"
              >
                <QuoraIcon className="size-4" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-y border-border py-8 lg:border-l lg:border-y-0 lg:py-3 lg:pl-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {textFor(locale, "संदेश", "Enquiries")}
          </p>
          <h2 className="font-hindi text-2xl font-bold">
            {textFor(locale, "अपना संदेश भेजें", "Send an enquiry")}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
            {textFor(
              locale,
              "कृपया केवल जनहित से जुड़े संदेश भेजें। नागरिकों की निजी जानकारी संदेश में साझा न करें।",
              "Please send public-interest enquiries only. Do not include private information about other people.",
            )}
          </p>
          <form onSubmit={submitEnquiry} className="mt-7 space-y-5" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField id="contact-name" label={textFor(locale, "पूरा नाम", "Full name")}>
                <Input
                  id="contact-name"
                  autoComplete="name"
                  required
                  maxLength={120}
                  value={values.name}
                  onChange={(event) => update("name", event.currentTarget.value)}
                />
              </FormField>
              <FormField id="contact-phone" label={textFor(locale, "फोन नंबर", "Phone number")}>
                <Input
                  id="contact-phone"
                  autoComplete="tel"
                  type="tel"
                  required
                  maxLength={20}
                  value={values.phone}
                  onChange={(event) => update("phone", event.currentTarget.value)}
                />
              </FormField>
            </div>
            <FormField
              id="contact-email"
              label={textFor(locale, "ईमेल (वैकल्पिक)", "Email address (optional)")}
            >
              <Input
                id="contact-email"
                autoComplete="email"
                type="email"
                maxLength={254}
                value={values.email}
                onChange={(event) => update("email", event.currentTarget.value)}
              />
            </FormField>
            <FormField id="contact-subject" label={textFor(locale, "विषय", "Subject")}>
              <Input
                id="contact-subject"
                required
                minLength={3}
                maxLength={120}
                value={values.subject}
                onChange={(event) => update("subject", event.currentTarget.value)}
              />
            </FormField>
            <FormField id="contact-message" label={textFor(locale, "संदेश", "Message")}>
              <Textarea
                id="contact-message"
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                value={values.message}
                onChange={(event) => update("message", event.currentTarget.value)}
              />
            </FormField>
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) => update("website", event.currentTarget.value)}
              />
            </div>
            {status === "success" && (
              <p role="status" className="border-l-2 border-primary pl-3 text-sm text-foreground">
                {textFor(
                  locale,
                  "आपका संदेश भेज दिया गया है। धन्यवाद।",
                  "Your message has been received. Thank you.",
                )}
              </p>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="border-l-2 border-destructive pl-3 text-sm text-destructive"
              >
                {textFor(
                  locale,
                  "संदेश नहीं भेजा जा सका। कृपया जानकारी जाँचें या कुछ देर बाद प्रयास करें।",
                  "We could not send your message. Check the details or try again later.",
                )}
              </p>
            )}
            <Button type="submit" disabled={status === "sending"} className="gap-2">
              {status === "sending"
                ? textFor(locale, "भेजा जा रहा है…", "Sending…")
                : textFor(locale, "संदेश भेजें", "Send message")}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Button>
          </form>
        </div>
      </section>
    </SiteFrame>
  );
}

function ContactDetail({
  icon: Icon,
  title,
  value,
}: {
  icon: typeof MapPin;
  title: string;
  value: ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={1.7} />
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <div className="mt-1 text-sm leading-6 text-muted-foreground">{value}</div>
      </div>
    </div>
  );
}

function FormField({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
