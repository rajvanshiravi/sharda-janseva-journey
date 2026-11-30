import { queryOptions } from "@tanstack/react-query";
import {
  SEEDED_NEWS_ITEMS,
  SEEDED_PUBLIC_STATEMENTS,
  SEEDED_TIMELINE_ITEMS,
  type EventItem,
  type GalleryItem,
  type InitiativeItem,
  type NewsItem,
} from "@/lib/editorial-releases";

const STATIC_GALLERY_ITEMS: GalleryItem[] = [];
const STATIC_EVENT_ITEMS: EventItem[] = [];
const STATIC_INITIATIVE_ITEMS: InitiativeItem[] = [];

export const homepageContentQuery = queryOptions({
  queryKey: ["public", "homepage"],
  queryFn: async () => ({
    timeline: SEEDED_TIMELINE_ITEMS,
    news: SEEDED_NEWS_ITEMS.slice(0, 3),
    statements: SEEDED_PUBLIC_STATEMENTS.slice(0, 1),
  }),
});

export const publicTimelineQuery = queryOptions({
  queryKey: ["public", "timeline"],
  queryFn: async () => SEEDED_TIMELINE_ITEMS,
});

export const publicNewsQuery = queryOptions({
  queryKey: ["public", "news"],
  queryFn: async () => SEEDED_NEWS_ITEMS,
});

export const publicArticleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["public", "news", slug],
    queryFn: async (): Promise<NewsItem | null> =>
      SEEDED_NEWS_ITEMS.find((item) => item.slug === slug) ?? null,
  });

export const publicGalleryQuery = queryOptions({
  queryKey: ["public", "gallery"],
  queryFn: async () => STATIC_GALLERY_ITEMS,
});

export const publicConnectQuery = queryOptions({
  queryKey: ["public", "connect"],
  queryFn: async () => ({
    gallery: STATIC_GALLERY_ITEMS,
    events: STATIC_EVENT_ITEMS,
  }),
});

export const publicInitiativesQuery = queryOptions({
  queryKey: ["public", "initiatives"],
  queryFn: async () => STATIC_INITIATIVE_ITEMS,
});
