import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import {
  SEEDED_NEWS_ITEMS,
  SEEDED_PUBLIC_STATEMENTS,
  SEEDED_TIMELINE_ITEMS,
} from "@/lib/editorial-releases";

export const homepageContentQuery = queryOptions({
  queryKey: ["public", "homepage"],
  queryFn: async () => {
    const [timeline, news, statements] = await Promise.all([
      supabase.from("timeline").select("*").eq("published", true).order("display_order"),
      supabase
        .from("news")
        .select("*")
        .eq("status", "published")
        .not("published_at", "is", null)
        .lte("published_at", new Date().toISOString())
        .order("published_at", { ascending: false })
        .limit(3),
      supabase
        .from("public_statements")
        .select("*")
        .eq("published", true)
        .order("published_at", { ascending: false })
        .limit(1),
    ]);
    if (timeline.error) throw timeline.error;
    if (news.error) throw news.error;
    if (statements.error) throw statements.error;
    const timelineRows = timeline.data ?? [];
    const newsRows = news.data ?? [];
    const statementRows = statements.data ?? [];
    return {
      timeline: timelineRows.length ? timelineRows : SEEDED_TIMELINE_ITEMS,
      news: newsRows.length ? newsRows : SEEDED_NEWS_ITEMS.slice(0, 3),
      statements: statementRows.length ? statementRows : SEEDED_PUBLIC_STATEMENTS.slice(0, 1),
    };
  },
});

export const publicTimelineQuery = queryOptions({
  queryKey: ["public", "timeline"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("timeline")
      .select("*")
      .eq("published", true)
      .order("display_order");
    if (error) throw error;
    const rows = data ?? [];
    return rows.length ? rows : SEEDED_TIMELINE_ITEMS;
  },
});

export const publicNewsQuery = queryOptions({
  queryKey: ["public", "news"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .eq("status", "published")
      .not("published_at", "is", null)
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false });
    if (error) throw error;
    const rows = data ?? [];
    return rows.length ? rows : SEEDED_NEWS_ITEMS;
  },
});

export const publicArticleQuery = (slug: string) =>
  queryOptions({
    queryKey: ["public", "news", slug],
    queryFn: async (): Promise<Tables<"news"> | null> => {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .not("published_at", "is", null)
        .lte("published_at", new Date().toISOString())
        .maybeSingle();
      if (error) throw error;
      return data ?? SEEDED_NEWS_ITEMS.find((item) => item.slug === slug) ?? null;
    },
  });

export const publicGalleryQuery = queryOptions({
  queryKey: ["public", "gallery"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .eq("published", true)
      .order("display_order")
      .order("event_date", { ascending: false });
    if (error) throw error;
    return data ?? [];
  },
});

export const publicConnectQuery = queryOptions({
  queryKey: ["public", "connect"],
  queryFn: async () => {
    const [gallery, events] = await Promise.all([
      supabase
        .from("gallery")
        .select("*")
        .eq("published", true)
        .order("event_date", { ascending: false }),
      supabase
        .from("events")
        .select("*")
        .eq("published", true)
        .order("event_date", { ascending: false }),
    ]);
    if (gallery.error) throw gallery.error;
    if (events.error) throw events.error;
    return { gallery: gallery.data ?? [], events: events.data ?? [] };
  },
});

export const publicInitiativesQuery = queryOptions({
  queryKey: ["public", "initiatives"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("initiatives")
      .select("*")
      .eq("published", true)
      .order("display_order");
    if (error) throw error;
    return data ?? [];
  },
});
