import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, SiteFrame } from "@/components/site-frame";

export const Route = createFileRoute("/news/$slug")({
  head: ({ params }) => {
    const articleTitle = params.slug.replaceAll("-", " ");
    return { meta: [
      { title: `${articleTitle} | Sharda Raj Newsroom` },
      { name: "description", content: "Official newsroom article from Sharda Raj. Published articles are verified and available in Hindi and English." },
      { property: "og:title", content: `${articleTitle} | Sharda Raj Newsroom` },
      { property: "og:description", content: "Official newsroom article from Sharda Raj." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ] };
  },
  component: NewsArticlePage,
});

function NewsArticlePage() {
  const { locale } = useLocale();
  return (
    <SiteFrame>
      <section className="site-container max-w-4xl py-10 sm:py-14 lg:py-20">
        <Button asChild variant="ghost" className="mb-8 gap-2 px-0">
          <Link to="/news"><ArrowLeft aria-hidden="true" className="size-4" />{textFor(locale, "समाचार कक्ष पर लौटें", "Back to newsroom")}</Link>
        </Button>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{textFor(locale, "समाचार कक्ष", "Newsroom")}</p>
        <h1 className="font-hindi text-4xl font-bold leading-tight sm:text-5xl">{textFor(locale, "यह लेख उपलब्ध नहीं है", "This article is not available")}</h1>
        <div className="mt-8">
          <EditorialEmpty title={textFor(locale, "कोई प्रकाशित लेख इस पते से मेल नहीं खाता", "No published article matches this address")}
            description={textFor(locale, "केवल प्रकाशित लेख उपलब्ध होते हैं। कृपया समाचार कक्ष में नवीनतम सत्यापित अपडेट देखें।", "Only published articles are available. Visit the newsroom for the latest verified updates.")} />
        </div>
      </section>
    </SiteFrame>
  );
}