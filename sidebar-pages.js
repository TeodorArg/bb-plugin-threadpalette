import { experimental_useSidebarThreads as useSidebarThreads } from "@get-bb/plugin-sdk/app";
import { useEffect, useLayoutEffect, useRef } from "react";

export const INITIAL_THREAD_ROWS = 10;

export function flatPageOptions(enabled, projectId) {
  return {
    experimental_paginateActive: "flat",
    experimental_enabled: enabled,
    limit: INITIAL_THREAD_ROWS,
    ...(projectId === undefined ? {} : { experimental_projectFilter: { projectId } }),
  };
}

export function ProjectThreadPage({ projectId, report }) {
  const { threads, status, experimental_page: page } = useSidebarThreads(flatPageOptions(true, projectId));
  const fetchNextPage = page?.fetchNextPage;
  const hasNextPage = page?.hasNextPage;
  const isFetchingNextPage = page?.isFetchingNextPage;
  const isFetchNextPageError = page?.isFetchNextPageError;
  useLayoutEffect(() => {
    report(projectId, { threads, status, page: { fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } });
  }, [projectId, report, threads, status, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError]);
  useLayoutEffect(() => () => report(projectId, null), [projectId, report]);
  return null;
}

export function LoadRemainingPages({ page, threads }) {
  const { fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } = page;
  const requestedThreads = useRef(null);
  useEffect(() => {
    if (!fetchNextPage || !hasNextPage || isFetchingNextPage || isFetchNextPageError || requestedThreads.current === threads) return;
    requestedThreads.current = threads;
    void fetchNextPage();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError, threads]);
  return null;
}
