import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textFor, useLocale } from "@/components/locale-provider";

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
      <main id="main-content" className="page-enter">{children}</main>
      <SiteFooter />
      <MobileContactShortcut />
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
        <Link to="/" className="group flex shrink-0 items-center gap-3" onClick={closeMenu}>
          <span className="flex size-11 items-center justify-center border border-primary/30 text-primary">
            <span className="font-hindi text-2xl leading-none">शा</span>
          </span>
          <span className="leading-tight">
            <span className="block font-hindi text-lg font-bold">शारदा राज</span>
            <span className="mt-0.5 block text-[0.64rem] font-semibold tracking-[0.12em] text-muted-foreground">
              SHARDA RAJ
            </span>
          </span>
        </Link>

        <nav aria-label={textFor(locale, "मुख्य नेविगेशन", "Main navigation")} className="hidden items-center gap-4 xl:flex">
          {navigation.map((item) => {
            const active = location.pathname === item.to || (item.to === "/news" && location.pathname.startsWith("/news/"));
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`border-b-2 py-2 text-[0.76rem] font-medium transition-colors ${active ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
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
            aria-label={textFor(locale, "भाषा बदलें", "Switch language")}
            onClick={() => setLocale(locale === "hi" ? "en" : "hi")}
            className="min-w-16 font-semibold"
          >
            {locale === "hi" ? "EN" : "हिंदी"}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden"
            aria-label={menuOpen ? textFor(locale, "मेन्यू बंद करें", "Close menu") : textFor(locale, "मेन्यू खोलें", "Open menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label={textFor(locale, "मुख्य नेविगेशन", "Main navigation")} className="border-t border-border bg-background px-4 py-3 xl:hidden">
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
          <p className="font-hindi text-2xl font-bold">शारदा राज</p>
          <p className="mt-1 text-xs font-semibold tracking-[0.16em] opacity-70">SHARDA RAJ</p>
          <p className="mt-5 max-w-sm font-hindi text-base leading-7 opacity-80">
            {textFor(locale, "जनसेवा • सामाजिक न्याय • जनहित", "Public Service • Social Justice • Public Welfare")}
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] opacity-60">
            {textFor(locale, "नेविगेशन", "Explore")}
          </p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {navigation.slice(1).map((item) => (
              <Link key={item.to} to={item.to} className="opacity-80 transition-opacity hover:opacity-100">
                {textFor(locale, item.hi, item.en)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] opacity-60">
            {textFor(locale, "आधिकारिक जानकारी", "Official information")}
          </p>
          <p className="max-w-xs text-sm leading-6 opacity-80">
            {textFor(locale, "कार्यालय और संपर्क विवरण की पुष्टि के बाद यहाँ प्रकाशित किए जाएँगे।", "Office and contact details will be published here once confirmed.")}
          </p>
          <Link to="/privacy-policy" className="mt-4 inline-block text-sm underline decoration-background/40 underline-offset-4 opacity-80 hover:opacity-100">
            {textFor(locale, "गोपनीयता नीति", "Privacy policy")}
          </Link>
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="site-container flex flex-col gap-2 py-4 text-xs opacity-60 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Sharda Raj</span>
          <Link to="/admin" className="hover:opacity-100">{textFor(locale, "प्रशासक प्रवेश", "Administrator access")}</Link>
        </div>
      </div>
    </footer>
  );
}

function MobileContactShortcut() {
  const { locale } = useLocale();
  return (
    <Button asChild size="sm" className="fixed bottom-4 right-4 z-20 gap-2 shadow-md lg:hidden">
      <Link to="/contact">
        <ArrowDownRight aria-hidden="true" className="size-4" />
        {textFor(locale, "संपर्क", "Contact")}
      </Link>
    </Button>
  );
}

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <section className="site-container border-b border-border py-12 sm:py-16 lg:py-20">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>
      <h1 className="max-w-4xl font-hindi text-4xl font-bold leading-[1.15] sm:text-5xl lg:text-6xl">{title}</h1>
      {description && <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  return (
    <div className="mb-8 max-w-2xl">
      {eyebrow && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>}
      <h2 className="font-hindi text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 leading-7 text-muted-foreground">{description}</p>}
    </div>
  );
}

export function PortraitPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`portrait-placeholder flex min-h-72 items-end p-6 sm:min-h-96 sm:p-8 ${className}`}>
      <div className="relative z-10 max-w-xs border-l-2 border-primary pl-4">
        <p className="font-hindi text-4xl font-bold leading-none text-primary">शा</p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-foreground/75">{label}</p>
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

export function TextLink({ to, children }: { to: "/about" | "/public-journey" | "/public-connect" | "/gallery" | "/news"; children: ReactNode }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 text-sm font-semibold text-primary">
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}