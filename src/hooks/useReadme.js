import { useState, useEffect, useRef } from 'react';
import { parseReadme } from '../lib/parseReadme';
import { FALLBACK_DATA } from '../lib/constants';

const README_URL = 'https://raw.githubusercontent.com/mvanhorn/last30days-skill/main/README.md';
const REPO_API = 'https://api.github.com/repos/mvanhorn/last30days-skill';
const CACHE_KEY = 'last30-cache-v2';
const CACHE_TTL = 60 * 60 * 1000; // 1 hour
const REFRESH_INTERVAL = 30 * 60 * 1000; // 30 minutes

function getCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { data, timestamp } = JSON.parse(raw);
    return { data, timestamp, fresh: Date.now() - timestamp < CACHE_TTL };
  } catch {
    return null;
  }
}

function setCache(data) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
  } catch { /* storage full — ignore */ }
}

async function fetchData() {
  const [readmeRes, repoRes] = await Promise.allSettled([
    fetch(README_URL),
    fetch(REPO_API),
  ]);

  let data = FALLBACK_DATA;

  if (readmeRes.status === 'fulfilled' && readmeRes.value.ok) {
    const md = await readmeRes.value.text();
    data = parseReadme(md);
  }

  if (repoRes.status === 'fulfilled' && repoRes.value.ok) {
    const repo = await repoRes.value.json();
    data = {
      ...data,
      meta: {
        ...data.meta,
        stars: repo.stargazers_count || data.meta.stars,
        forks: repo.forks_count || data.meta.forks,
      },
    };
  }

  return data;
}

export function useReadme() {
  const [data, setData] = useState(() => {
    const cached = getCache();
    return cached ? cached.data : FALLBACK_DATA;
  });
  const [loading, setLoading] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const cached = getCache();

      if (cached?.fresh) {
        if (!cancelled) {
          setData(cached.data);
          setLoading(false);
        }
        return; // skip network when cache is fresh
      }

      try {
        const fresh = await fetchData();
        if (!cancelled) {
          setData(fresh);
          setCache(fresh);
        }
      } catch {
        // keep cached or fallback
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();

    // Auto-refresh when tab is active
    intervalRef.current = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchData().then((fresh) => {
          if (!cancelled) {
            setData(fresh);
            setCache(fresh);
          }
        }).catch(() => {});
      }
    }, REFRESH_INTERVAL);

    return () => {
      cancelled = true;
      clearInterval(intervalRef.current);
    };
  }, []);

  return { data, loading };
}
