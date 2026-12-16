/**
 * One verse search for the Find a verse screen: the first page for a query,
 * more pages on demand, and the topics near it. Results are references held
 * in this state only; the text is read per card through services/bible.
 */
import { useCallback, useEffect, useRef, useState } from 'react';

import { relatedTopics, searchVerseRanges, uniqueRanges, type RefRange } from '@/services/bible';

export type VerseSearchState = {
  /** `idle` with no query; `failed` only when the first page could not be had. */
  status: 'idle' | 'loading' | 'ready' | 'failed';
  ranges: RefRange[];
  didYouMean: string[];
  /** Other words to try, without the query itself. */
  topics: string[];
  hasMore: boolean;
  loadingMore: boolean;
  /** Out of reach of the Platform: these verses hold the words themselves. */
  onDevice: boolean;
};

const IDLE: VerseSearchState = {
  status: 'idle',
  ranges: [],
  didYouMean: [],
  topics: [],
  hasMore: false,
  loadingMore: false,
  onDevice: false,
};

/** What one search brought back; `key` says which search, so a reply for an
 * earlier query is never shown under a later one. */
type Found = {
  key: string;
  failed: boolean;
  ranges: RefRange[];
  didYouMean: string[];
  nextPageToken: string | null;
  onDevice: boolean;
};

const NOTHING = { ranges: [], didYouMean: [], nextPageToken: null, onDevice: false };

export function useVerseSearch(translationId: string | null, query: string) {
  const q = query.trim();
  // Bumped to run the same query again (Try again).
  const [attempt, setAttempt] = useState(0);
  const active = translationId !== null && q !== '';
  const key = active ? `${translationId}\n${q}\n${attempt}` : '';
  const [found, setFound] = useState<Found | null>(null);
  const [topics, setTopics] = useState<{ key: string; list: string[] } | null>(null);
  const [loadingMoreKey, setLoadingMoreKey] = useState<string | null>(null);
  // One page at a time: set while a next page is on its way.
  const fetchingMore = useRef(false);

  useEffect(() => {
    if (!translationId || q === '') return;
    let live = true;
    fetchingMore.current = false;
    searchVerseRanges(translationId, q)
      .then((page) => {
        if (!live) return;
        setFound({
          key,
          failed: false,
          ranges: uniqueRanges(page.ranges),
          didYouMean: page.didYouMean,
          nextPageToken: page.nextPageToken,
          onDevice: page.onDevice,
        });
      })
      .catch(() => {
        if (live) setFound({ ...NOTHING, key, failed: true });
      });
    void relatedTopics(translationId, q).then((list) => {
      const own = q.toLowerCase();
      if (live) setTopics({ key, list: list.filter((t) => t.toLowerCase() !== own) });
    });
    return () => {
      live = false;
    };
  }, [translationId, q, key]);

  const mine = active && found?.key === key ? found : null;
  const token = mine?.nextPageToken ?? null;

  const loadMore = useCallback(() => {
    if (!translationId || !token || fetchingMore.current) return;
    fetchingMore.current = true;
    setLoadingMoreKey(key);
    searchVerseRanges(translationId, q, token)
      .then((page) => {
        setFound((f) =>
          f?.key === key
            ? {
                ...f,
                ranges: uniqueRanges([...f.ranges, ...page.ranges]),
                nextPageToken: page.nextPageToken,
              }
            : f,
        );
      })
      // The token is still there: scrolling to the end again retries the page.
      .catch(() => {})
      .finally(() => {
        fetchingMore.current = false;
        setLoadingMoreKey((k) => (k === key ? null : k));
      });
  }, [translationId, q, key, token]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  const state: VerseSearchState = !active
    ? IDLE
    : {
        status: mine === null ? 'loading' : mine.failed ? 'failed' : 'ready',
        ranges: mine?.ranges ?? [],
        didYouMean: mine?.didYouMean ?? [],
        topics: topics?.key === key ? topics.list : [],
        hasMore: token !== null,
        loadingMore: loadingMoreKey === key,
        onDevice: mine?.onDevice ?? false,
      };

  return { ...state, loadMore, retry };
}
