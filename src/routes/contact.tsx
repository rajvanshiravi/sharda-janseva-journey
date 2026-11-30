import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { textFor, useLocale } from "@/components/locale-provider";
import { MediumIcon, PageIntro, QuoraIcon, SiteFrame } from "@/components/site-frame";
import { enquirySchema } from "@/lib/contact-validation";
import { buildPageHead, canonicalUrl, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    buildPageHead({
      title: "Contact Official Office | Sharda Raj",
      description:
        "Contact the official office of Sharda Raj in Powayan, Shahjahanpur, Uttar Pradesh or email contact@shardaraj.in for public-interest questions, suggestions and dialogue.",
      path: "/contact",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        url: canonicalUrl("/contact"),
        name: "Contact Official Office | Sharda Raj",
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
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
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "activation" | "mailto" | "error"
  >("idle");
  const [errorDetail, setErrorDetail] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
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
      const firstIssue = parsed.error.issues[0];
      const field = firstIssue?.path[0];
      const fieldMessage =
        field === "name"
          ? textFor(
              locale,
              "कृपया अपना पूरा नाम लिखें (कम से कम 2 अक्षर)।",
              "Please enter your full name (at least 2 characters).",
            )
          : field === "phone"
            ? textFor(
                locale,
                "कृपया सही फोन नंबर लिखें (7 से 20 अंक)।",
                "Please enter a valid phone number (7–20 digits).",
              )
            : field === "email"
              ? textFor(
                  locale,
                  "कृपया सही ईमेल पता लिखें या इसे खाली छोड़ दें।",
                  "Please enter a valid email address or leave it blank.",
                )
              : field === "subject"
                ? textFor(
                    locale,
                    "कृपया संदेश का विषय लिखें।",
                    "Please enter a subject for your message.",
                  )
                : field === "message"
                  ? textFor(locale, "कृपया अपना संदेश लिखें।", "Please enter your message.")
                  : textFor(
                      locale,
                      "कृपया सभी आवश्यक जानकारी सही से भरें।",
                      "Please check the required fields and try again.",
                    );
      setErrorDetail(fieldMessage);
      setStatus("error");
      return;
    }
    setErrorDetail(null);
    const bodyLines = [
      `Name: ${parsed.data.name}`,
      `Phone: ${parsed.data.phone}`,
      ...(parsed.data.email ? [`Email: ${parsed.data.email}`] : []),
      "",
      parsed.data.message,
    ];
    const mailtoUrl = `mailto:contact@shardaraj.in?subject=${encodeURIComponent(parsed.data.subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    setFallbackMailto(mailtoUrl);
    setStatus("sending");

    try {
      const response = await fetch("https://formsubmit.co/ajax/contact@shardaraj.in", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: parsed.data.name,
          phone: parsed.data.phone,
          ...(parsed.data.email ? { email: parsed.data.email, _replyto: parsed.data.email } : {}),
          _subject: `[Sharda Raj Website] ${parsed.data.subject}`,
          subject: parsed.data.subject,
          message: parsed.data.message,
          _captcha: "false",
          _template: "table",
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }

      if (result?.success === "false" || result?.success === false) {
        if (result.message?.toLowerCase().includes("activation")) {
          setStatus("activation");
          return;
        }
        throw new Error(result.message || "Form submission rejected");
      }

      setValues({ name: "", phone: "", email: "", subject: "", message: "", website: "" });
      setStatus("success");
    } catch {
      window.location.href = mailtoUrl;
      setStatus("mailto");
    }
  };

  const update = (key: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (status !== "idle") {
      setStatus("idle");
      setErrorDetail(null);
    }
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
                "ग्राम बनियानी, पो. जेवां, पुवायाँ, शाहजहाँपुर, उत्तर प्रदेश 242401",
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
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.facebook.com/shardarajpasi"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={textFor(locale, "फेसबुक: shardarajpasi", "Facebook: shardarajpasi")}
                title={textFor(locale, "फेसबुक: shardarajpasi", "Facebook: shardarajpasi")}
                className="inline-flex items-center justify-center text-primary transition-opacity hover:opacity-75"
              >
                <Facebook aria-hidden="true" className="size-5" strokeWidth={1.7} />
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
                className="inline-flex items-center justify-center text-primary transition-opacity hover:opacity-75"
              >
                <Instagram aria-hidden="true" className="size-5" strokeWidth={1.7} />
              </a>
              <a
                href="https://medium.com/@shardaraj"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={textFor(locale, "मीडियम: @shardaraj", "Medium: @shardaraj")}
                title={textFor(locale, "मीडियम: @shardaraj", "Medium: @shardaraj")}
                className="inline-flex items-center justify-center text-primary transition-opacity hover:opacity-75"
              >
                <MediumIcon className="size-5" />
              </a>
              <a
                href="https://www.quora.com/profile/Sharda-Raj-2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={textFor(locale, "क्वोरा: शारदा राज", "Quora: Sharda Raj")}
                title={textFor(locale, "क्वोरा: शारदा राज", "Quora: Sharda Raj")}
                className="inline-flex items-center justify-center text-primary transition-opacity hover:opacity-75"
              >
                <QuoraIcon className="size-5" />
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
                minLength={2}
                maxLength={120}
                value={values.subject}
                onChange={(event) => update("subject", event.currentTarget.value)}
              />
            </FormField>
            <FormField id="contact-message" label={textFor(locale, "संदेश", "Message")}>
              <Textarea
                id="contact-message"
                required
                minLength={2}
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
                  "आपका संदेश contact@shardaraj.in पर भेज दिया गया है। धन्यवाद।",
                  "Your message has been sent to contact@shardaraj.in. Thank you.",
                )}
              </p>
            )}
            {status === "activation" && (
              <p role="status" className="border-l-2 border-primary pl-3 text-sm text-foreground">
                {textFor(
                  locale,
                  "प्रथम बार सक्रियण के लिए contact@shardaraj.in पर एक पुष्टिकरण ईमेल भेजा गया है। उस लिंक पर क्लिक करने के बाद सभी संदेश सीधे इनबॉक्स में आने लगेंगे। ",
                  "A one-time activation email has been sent to contact@shardaraj.in. Click the confirmation link in that inbox once to enable direct delivery. ",
                )}
                {fallbackMailto && (
                  <a
                    href={fallbackMailto}
                    className="font-semibold text-primary underline underline-offset-4"
                  >
                    {textFor(locale, "ईमेल ऐप से अभी भेजें", "Send now via your email app")}
                  </a>
                )}
              </p>
            )}
            {status === "mailto" && fallbackMailto && (
              <p role="status" className="border-l-2 border-primary pl-3 text-sm text-foreground">
                {textFor(
                  locale,
                  "आपका संदेश आपके ईमेल ऐप में तैयार कर दिया गया है। यदि ऐप स्वतः न खुले, तो ",
                  "Your message has been prepared in your email app. If it did not open automatically, ",
                )}
                <a
                  href={fallbackMailto}
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  {textFor(
                    locale,
                    "यहाँ क्लिक करके ईमेल भेजें",
                    "click here to email contact@shardaraj.in",
                  )}
                </a>
                .
              </p>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="border-l-2 border-destructive pl-3 text-sm text-destructive"
              >
                {errorDetail ??
                  textFor(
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
