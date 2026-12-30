import type { BlogPost } from "@/lib/blog";
import type { RichBlogArticle } from "@/data/blog/rcbo-au-nz-guide";
import { resolveBlogJourney } from "@/lib/blog-links";
import local from "@/data/blog/local.ru.json";
import published from "@/data/blog/published.ru.json";

// Server-side text overlays only. Listing / publication state, images, product
// associations, publication dates and route keys always come from the source.
type Translation = Pick<BlogPost,
  "slug" | "title" | "seoTitle" | "seoDescription" | "excerpt" | "coverImageAlt" |
  "body" | "intent" | "faq" | "internalLinks" | "externalLinks"
> & { richContent?: RichBlogArticle };

function index(entries: unknown[]) {
  return new Map((entries as Translation[]).map((entry) => [entry.slug, entry]));
}

const localArticles = index(local);
const publishedArticles = index(published);

function translateRichContent(source: RichBlogArticle, translated: RichBlogArticle): RichBlogArticle {
  // Some editor records link to slugs derived from the English headings. Resolve
  // those before changing the headings, keeping the original section IDs intact.
  const journey = resolveBlogJourney(source.journey, source.sections).map((step, i) => ({
    anchor: step.anchor,
    label: /^Step \d+$/i.test(step.label) ? `Шаг ${i + 1}` :
      translated.journey.find((entry) => entry.anchor === step.anchor)?.label ?? `Шаг ${i + 1}`,
  }));
  return {
    ...source,
    title: translated.title,
    seoTitle: translated.seoTitle,
    seoDescription: translated.seoDescription,
    eyebrow: translated.eyebrow,
    lead: translated.lead,
    complianceNote: translated.complianceNote,
    heroImageAlt: translated.heroImageAlt,
    intent: translated.intent,
    about: translated.about,
    journey,
    quickNavigator: translated.quickNavigator,
    sections: translated.sections,
    faq: translated.faq,
    references: translated.references,
  };
}

export function localizedRichArticle(source: RichBlogArticle, locale: string): RichBlogArticle {
  const translated = locale === "ru" && localArticles.get(source.slug)?.richContent;
  return translated ? translateRichContent(source, translated) : source;
}

export function localizedBlogPost(post: BlogPost, locale: string): BlogPost {
  if (locale !== "ru") return post;
  // The local fallback and CMS versions of the Wi-Fi comparison have different bodies.
  // The compact homepage feed omits status. Its unique CMS slugs still have Russian titles.
  const translated = (post.status === "published" && publishedArticles.get(post.slug))
    || localArticles.get(post.slug) || publishedArticles.get(post.slug);
  if (!translated) return post;
  const { title, seoTitle, seoDescription, excerpt, coverImageAlt, intent, body, faq, internalLinks, externalLinks } = translated;
  return {
    ...post, title, seoTitle, seoDescription, excerpt, coverImageAlt, intent, body, faq, internalLinks, externalLinks,
    ...(post.richContent && translated.richContent
      ? { richContent: translateRichContent(post.richContent, translated.richContent) } : {}),
  };
}
