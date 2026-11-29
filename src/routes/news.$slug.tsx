import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { textFor, useLocale } from "@/components/locale-provider";
import { EditorialEmpty, SiteFrame } from "@/components/site-frame";
import { publicArticleQuery } from "@/lib/public-content";
import { buildPageHead, canonicalUrl, DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/news/$slug")({
  loader: ({ context, params }) =>
    context.queryClient.ensureQueryData(publicArticleQuery(params.slug)),
  head: ({ params, loaderData }) => {
    const articleTitle =
      loaderData?.seo_title_en || loaderData?.title_en || params.slug.replaceAll("-", " ");
    const articleDescription =
      loaderData?.seo_description_en ||
      loaderData?.excerpt_en ||
      "Official press release and public statement from Sharda Raj.";
    const path = `/news/${params.slug}`;
    const image = loaderData?.featured_image?.startsWith("https://")
      ? loaderData.featured_image
      : DEFAULT_OG_IMAGE;

    return buildPageHead({
      title: `${articleTitle} | Sharda Raj Newsroom`,
      description: articleDescription,
      path,
      ogType: "article",
      image,
      imageAlt: articleTitle,
      publishedTime: loaderData?.published_at ?? null,
      modifiedTime: loaderData?.updated_at ?? null,
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: articleTitle,
        description: articleDescription,
        image: [image],
        ...(loaderData?.published_at ? { datePublished: loaderData.published_at } : {}),
        ...(loaderData?.updated_at ? { dateModified: loaderData.updated_at } : {}),
        author: { "@id": `${SITE_URL}/#person` },
        publisher: { "@id": `${SITE_URL}/#person` },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonicalUrl(path),
        },
      },
    });
  },
  component: NewsArticlePage,
});

function NewsArticlePage() {
  const { locale } = useLocale();
  const article = Route.useLoaderData();
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <SiteFrame>
      <section className="site-container max-w-4xl py-10 sm:py-14 lg:py-20">
        <Button asChild variant="ghost" className="mb-8 gap-2 px-0">
          <Link to="/news">
            <ArrowLeft aria-hidden="true" className="size-4" />
            {textFor(locale, "समाचार कक्ष पर लौटें", "Back to newsroom")}
          </Link>
        </Button>
        {article ? (
          <article>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {article.category === "press-releases"
                ? textFor(locale, "प्रेस विज्ञप्ति", "Press release")
                : article.category === "public-statements"
                  ? textFor(locale, "सार्वजनिक वक्तव्य", "Public statement")
                  : article.category.replaceAll("-", " ")}
            </p>
            <h1 className="font-hindi text-4xl font-bold leading-tight sm:text-5xl">
              {textFor(locale, article.title_hi, article.title_en)}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {article.published_at && (
                <time dateTime={article.published_at}>
                  {new Date(article.published_at).toLocaleDateString(
                    locale === "hi" ? "hi-IN" : "en-IN",
                    { day: "numeric", month: "long", year: "numeric" },
                  )}
                </time>
              )}
              <span>{article.author}</span>
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={copyLink}
                aria-label={
                  copied
                    ? textFor(locale, "लिंक कॉपी हुआ", "Link copied")
                    : textFor(locale, "लेख साझा करें", "Share article")
                }
                title={
                  copied
                    ? textFor(locale, "लिंक कॉपी हुआ", "Link copied")
                    : textFor(locale, "लेख साझा करें", "Share article")
                }
              >
                {copied ? (
                  <Check aria-hidden="true" className="size-4 text-primary" />
                ) : (
                  <Share2 aria-hidden="true" className="size-4" />
                )}
              </Button>
            </div>
            <p className="mt-7 border-l-2 border-primary pl-5 font-hindi text-lg leading-8 text-muted-foreground">
              {textFor(locale, article.excerpt_hi, article.excerpt_en)}
            </p>
            {article.featured_image && (
              <img
                src={article.featured_image}
                alt={textFor(locale, article.title_hi, article.title_en)}
                className="mt-9 aspect-[16/9] w-full object-cover"
              />
            )}
            <div className="prose prose-neutral mt-9 max-w-none whitespace-pre-wrap font-hindi text-base leading-8 text-foreground">
              {textFor(locale, article.content_hi, article.content_en)}
            </div>
          </article>
        ) : (
          <>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              {textFor(locale, "समाचार कक्ष", "Newsroom")}
            </p>
            <h1 className="font-hindi text-4xl font-bold leading-tight sm:text-5xl">
              {textFor(locale, "यह लेख उपलब्ध नहीं है", "This article is not available")}
            </h1>
            <div className="mt-8">
              <EditorialEmpty
                title={textFor(
                  locale,
                  "कोई प्रकाशित लेख इस पते से मेल नहीं खाता",
                  "No published article matches this address",
                )}
                description={textFor(
                  locale,
                  "केवल प्रकाशित लेख उपलब्ध होते हैं। कृपया समाचार कक्ष में नवीनतम सत्यापित अपडेट देखें।",
                  "Only published articles are available. Visit the newsroom for the latest verified updates.",
                )}
              />
            </div>
          </>
        )}
      </section>
    </SiteFrame>
  );
}
