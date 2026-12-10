"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ApiPaginationMeta, ApiResult } from "@/lib/api";
import { normalizePaginationMeta, type SiteListQueryParams } from "@/lib/site-sections";

export function useSiteListQuery<T>({
  initialItems,
  initialMeta,
  initialError,
  pageSize = 12,
  fetcher,
}: {
  initialItems: T[];
  initialMeta?: ApiPaginationMeta | null;
  initialError?: string | null;
  pageSize?: number;
  fetcher: (
    params: SiteListQueryParams,
    signal: AbortSignal
  ) => Promise<ApiResult<T[]>>;
}) {
  const [items, setItems] = useState<T[]>(initialItems);
  const [meta, setMeta] = useState(() =>
    normalizePaginationMeta(initialMeta, initialItems.length, 1, pageSize)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError ?? null);

  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const isFirstRenderRef = useRef(true);
  const abortRef = useRef<AbortController | null>(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const runFetch = useCallback(
    async (params: SiteListQueryParams) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setError(null);

      const res = await fetcherRef.current(params, controller.signal);
      if (controller.signal.aborted) return;

      setLoading(false);
      if (!res.ok) {
        if (res.code === "ABORTED") return;
        setError(res.message);
        return;
      }

      const list = Array.isArray(res.data) ? res.data : [];
      setItems(list);
      setMeta(
        normalizePaginationMeta(
          res.meta,
          list.length,
          params.page ?? 1,
          params.page_size ?? pageSize
        )
      );
    },
    [pageSize]
  );

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    const delay = q.trim() ? 250 : 0;
    const timer = setTimeout(() => {
      void runFetch({
        q: q.trim() || undefined,
        category: category || undefined,
        featured_only: featuredOnly || undefined,
        page,
        page_size: pageSize,
      });
    }, delay);

    return () => clearTimeout(timer);
  }, [q, category, featuredOnly, page, pageSize, runFetch]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const updateSearch = (nextQ: string) => {
    setPage(1);
    setQ(nextQ);
  };

  const updateCategory = (nextCat: string) => {
    setPage(1);
    setCategory(nextCat);
  };

  const updateFeaturedOnly = (nextFeatured: boolean) => {
    setPage(1);
    setFeaturedOnly(nextFeatured);
  };

  const clearFilters = () => {
    setQ("");
    setCategory("");
    setFeaturedOnly(false);
    setPage(1);
  };

  const retry = () => {
    void runFetch({
      q: q.trim() || undefined,
      category: category || undefined,
      featured_only: featuredOnly || undefined,
      page,
      page_size: pageSize,
    });
  };

  return {
    items,
    meta,
    loading,
    error,
    q,
    category,
    featuredOnly,
    page,
    hasActiveFilters: Boolean(q.trim() || category || featuredOnly),
    setPage,
    updateSearch,
    updateCategory,
    updateFeaturedOnly,
    clearFilters,
    retry,
  };
}
