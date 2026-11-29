import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, Facebook, Instagram, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textFor, useLocale } from "@/components/locale-provider";
import { MediumIcon, QuoraIcon } from "@/components/social-icons";

const navigation = [
  { to: "/", en: "Home", hi: "मुखपृष्ठ" },
  { to: "/about", en: "About", hi: "परिचय" },
  { to: "/public-journey", en: "Journey", hi: "जनयात्रा" },
  { to: "/public-service", en: "Public Service", hi: "जनसेवा" },
  { to: "/public-connect", en: "Public Connect", hi: "जनसंवाद" },
  { to: "/news", en: "Newsroom", hi: "समाचार" },
  { to: "/gallery", en: "Gallery", hi: "गैलरी" },
  { to: "/contact", en: "Contact", hi: "संपर्क" },
] as const;

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-sm bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" className="page-enter">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  const { locale, setLocale } = useLocale();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="site-container flex min-h-20 items-center justify-between gap-5 py-3">
        <Link to="/" className="group flex shrink-0 items-center" onClick={closeMenu}>
          <span className="leading-tight">
            <span className={`block text-lg font-bold ${locale === "hi" ? "font-hindi" : ""}`}>
              {textFor(locale, "शारदा राज", "Sharda Raj")}
            </span>
            <span className="mt-0.5 block text-[0.7rem] font-semibold tracking-[0.12em] text-muted-foreground">
              {textFor(locale, "सार्वजनिक नेतृत्व • लेखिका", "PUBLIC LEADERSHIP • AUTHOR")}
            </span>
          </span>
        </Link>

        <nav
          aria-label={textFor(locale, "मुख्य नेविगेशन", "Main navigation")}
          className="hidden items-center gap-5 xl:flex"
        >
          {navigation.map((item) => {
            const active =
              location.pathname === item.to ||
              (item.to === "/news" && location.pathname.startsWith("/news/"));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap border-b-2 py-2 text-sm font-medium transition-colors ${active ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
              >
                {textFor(locale, item.hi, item.en)}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            aria-label={textFor(locale, "भाषा बदलें", "Switch language to Hindi")}
            onClick={() => setLocale(locale === "hi" ? "en" : "hi")}
            className="min-w-16 font-semibold"
          >
            {locale === "hi" ? "English" : "Hindi"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={
              menuOpen
                ? textFor(locale, "मेन्यू बंद करें", "Close menu")
                : textFor(locale, "मेन्यू खोलें", "Open menu")
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label={textFor(locale, "मुख्य नेविगेशन", "Main navigation")}
          className="border-t border-border bg-background px-4 py-3 xl:hidden"
        >
          <div className="site-container grid grid-cols-2 gap-1 sm:grid-cols-4">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={`flex min-h-11 items-center px-3 text-sm ${location.pathname === item.to ? "font-semibold text-primary" : "text-foreground"}`}
              >
                {textFor(locale, item.hi, item.en)}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

function SiteFooter() {
  const { locale } = useLocale();
  return (
    <footer className="bg-foreground text-background">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr] md:py-16">
        <div>
          <p className={`text-2xl font-bold ${locale === "hi" ? "font-hindi" : ""}`}>
            {textFor(locale, "शारदा राज", "Sharda Raj")}
          </p>
          <p className="mt-1 text-xs font-semibold tracking-[0.16em] opacity-70">
            {textFor(locale, "सार्वजनिक नेतृत्व एवं लेखिका", "PUBLIC LEADERSHIP & AUTHOR")}
          </p>
          <p
            className={`mt-5 max-w-sm text-base leading-7 opacity-80 ${locale === "hi" ? "font-hindi" : ""}`}
          >
            {textFor(
              locale,
              "जनसेवा • सामाजिक न्याय • जनहित",
              "Public Service • Social Justice • Public Welfare",
            )}
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] opacity-60">
            {textFor(locale, "नेविगेशन", "Explore")}
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {navigation.slice(1).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="opacity-80 transition-opacity hover:opacity-100"
              >
                {textFor(locale, item.hi, item.en)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] opacity-60">
            {textFor(locale, "आधिकारिक जानकारी", "Official information")}
          </p>
          <a
            href="mailto:contact@shardaraj.in"
            className="inline-block text-sm font-medium underline decoration-background/40 underline-offset-4 opacity-90 hover:opacity-100"
          >
            contact@shardaraj.in
          </a>
          <p className="mt-2 max-w-xs text-sm leading-6 opacity-80">
            {textFor(
              locale,
              "ग्राम बनियानी, डाकघर जेवन, पुवायाँ, शाहजहाँपुर, उत्तर प्रदेश 242401",
              "Village Baniyani, P.O. Jewan, Powayan, Shahjahanpur, Uttar Pradesh 242401",
            )}
          </p>
          <div className="mt-4 flex items-center gap-3">
            <a
              href="https://www.facebook.com/shardarajpasi"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-9 items-center justify-center rounded-sm border border-background/20 opacity-85 transition-all hover:border-background/60 hover:opacity-100"
              aria-label={textFor(locale, "फेसबुक: shardarajpasi", "Facebook: shardarajpasi")}
              title={textFor(locale, "फेसबुक: shardarajpasi", "Facebook: shardarajpasi")}
            >
              <Facebook aria-hidden="true" className="size-4" />
            </a>
            <a
              href="https://www.instagram.com/shardarajofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-9 items-center justify-center rounded-sm border border-background/20 opacity-85 transition-all hover:border-background/60 hover:opacity-100"
              aria-label={textFor(
                locale,
                "इंस्टाग्राम: shardarajofficial",
                "Instagram: shardarajofficial",
              )}
              title={textFor(locale, "इंस्टाग्राम: shardarajofficial", "Instagram: shardarajofficial")}
            >
              <Instagram aria-hidden="true" className="size-4" />
            </a>
            <a
              href="https://medium.com/@shardaraj"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-9 items-center justify-center rounded-sm border border-background/20 opacity-85 transition-all hover:border-background/60 hover:opacity-100"
              aria-label={textFor(locale, "मीडियम: shardaraj", "Medium: shardaraj")}
              title={textFor(locale, "मीडियम: shardaraj", "Medium: shardaraj")}
            >
              <MediumIcon className="size-4" />
            </a>
            <a
              href="https://www.quora.com/profile/Sharda-Raj-2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-9 items-center justify-center rounded-sm border border-background/20 opacity-85 transition-all hover:border-background/60 hover:opacity-100"
              aria-label={textFor(locale, "क्वोरा: Sharda Raj", "Quora: Sharda Raj")}
              title={textFor(locale, "क्वोरा: Sharda Raj", "Quora: Sharda Raj")}
            >
              <QuoraIcon className="size-4" />
            </a>
            <a
              href="https://medium.com/@shardaraj"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center opacity-80 transition-opacity hover:opacity-100"
              aria-label={textFor(locale, "मीडियम: @shardaraj", "Medium: @shardaraj")}
              title={textFor(locale, "मीडियम: @shardaraj", "Medium: @shardaraj")}
            >
              <MediumIcon className="size-5" />
            </a>
            <a
              href="https://www.quora.com/profile/Sharda-Raj-2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center opacity-80 transition-opacity hover:opacity-100"
              aria-label={textFor(locale, "कोरा: Sharda Raj", "Quora: Sharda Raj")}
              title={textFor(locale, "कोरा: Sharda Raj", "Quora: Sharda Raj")}
            >
              <QuoraIcon className="size-5" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="site-container flex flex-col gap-2 py-4 text-xs opacity-70 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Sharda Raj</span>
          <Link
            to="/privacy-policy"
            className="underline decoration-background/40 underline-offset-4 transition-opacity hover:opacity-100"
          >
            {textFor(locale, "गोपनीयता नीति", "Privacy policy")}
          </Link>
        </div>
      </div>
    </footer>
  );
}

function MediumIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <circle cx="6.25" cy="12" r="4.75" />
      <ellipse cx="14.75" cy="12" rx="2.4" ry="4.4" />
      <ellipse cx="20.1" cy="12" rx="1.05" ry="3.9" />
    </svg>
  );
}

function QuoraIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <ellipse cx="11.2" cy="11.2" rx="6.6" ry="7.4" />
      <path d="M12.2 14.8c2.4 0 3.7 4.7 6.8 4.7 1 0 1.6-.4 2-1.1" />
    </svg>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="site-container border-b border-border py-12 sm:py-16 lg:py-20">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </p>
      <h1 className="max-w-4xl font-hindi text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="font-hindi text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 leading-7 text-muted-foreground">{description}</p>}
    </div>
  );
}

export function AuthorPortrait({
  alt,
  className = "",
  variant = "card",
}: {
  alt: string;
  className?: string;
  variant?: "hero" | "card";
}) {
  if (variant === "hero") {
    return (
      <div className={`relative flex items-end justify-center bg-transparent ${className}`}>
        <img
          src="/assets/sharda-raj-cutout.png"
          alt={alt}
          className="block max-h-[400px] w-full object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.12)] sm:max-h-[450px] md:max-h-[520px] lg:max-h-[620px]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[4/4.7] overflow-hidden border border-border/80 bg-secondary/40 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_38%,oklch(0.97_0.015_60)_0%,oklch(0.92_0.032_28)_58%,oklch(0.84_0.065_26)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-0 top-4 border border-b-0 border-primary/20 sm:inset-x-5 sm:top-5"
      />
      <img
        src="/assets/sharda-raj-cutout.png"
        alt={alt}
        className="relative z-10 mx-auto h-full w-full object-contain object-bottom px-3 pt-4 drop-shadow-[0_14px_26px_rgba(40,12,12,0.18)] sm:px-4 sm:pt-5"
      />
    </div>
  );
}

export function PortraitPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  const { locale } = useLocale();
  return (
    <div
      role="img"
      aria-label={label}
      className={`portrait-placeholder flex min-h-72 items-end p-6 sm:min-h-96 sm:p-8 ${className}`}
    >
      <div className="relative z-10 max-w-xs border-l-2 border-primary pl-4">
        <p className="font-hindi text-4xl font-bold leading-none text-primary">
          {textFor(locale, "शा", "SR")}
        </p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/75">
          {label}
        </p>
      </div>
    </div>
  );
}

export function EditorialEmpty({ title, description }: { title: string; description: string }) {
  return (
    <div className="border-y border-border py-10 sm:py-12">
      <p className="font-hindi text-xl font-semibold">{title}</p>
      <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{description}</p>
    </div>
  );
}

export function TextLink({
  to,
  children,
}: {
  to: "/about" | "/public-journey" | "/public-connect" | "/gallery" | "/news";
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 text-sm font-semibold text-primary"
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform group-hover:translate-x-1"
      />
    </Link>
  );
}
