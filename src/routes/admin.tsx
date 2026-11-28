import { createFileRoute } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";
import { textFor, useLocale } from "@/components/locale-provider";
import { SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [
    { title: "Administrator Access | Sharda Raj" },
    { name: "description", content: "Private administrator access for managing the official Sharda Raj website." },
    { property: "og:title", content: "Administrator Access | Sharda Raj" },
    { property: "og:description", content: "Private access for authorized website administrators." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: AdminPage,
});

function AdminPage() {
  const { locale } = useLocale();
  return (
    <SiteFrame>
      <section className="site-container max-w-3xl py-16 sm:py-24">
        <div className="mb-6 flex size-12 items-center justify-center border border-primary/25 text-primary"><LockKeyhole aria-hidden="true" className="size-5" /></div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "निजी क्षेत्र", "Private area")}</p>
        <h1 className="font-hindi text-4xl font-bold">{textFor(locale, "प्रशासक प्रवेश", "Administrator access")}</h1>
        <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
          {textFor(locale, "यह क्षेत्र केवल अधिकृत प्रशासकों के लिए है। सुरक्षित प्रवेश शुरू करने से पहले खाते और भूमिका की पुष्टि की जा रही है। सार्वजनिक पंजीकरण उपलब्ध नहीं होगा।", "This area is for authorized administrators only. Account and role setup is being confirmed before secure access is opened. Public registration will not be available.")}
        </p>
      </section>
    </SiteFrame>
  );
}