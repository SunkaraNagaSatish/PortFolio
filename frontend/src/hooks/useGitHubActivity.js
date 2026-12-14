import { useEffect, useState } from 'react';

const CACHE_KEY = 'gh-activity-cache-v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

function timeAgo(isoDate) {
  const diffMs = Date.now() - new Date(isoDate).getTime();
  const minutes = Math.floor(diffMs / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function describeEvent(event) {
  const repo = event.repo?.name?.split('/')?.[1] || event.repo?.name || 'a repo';
  const payload = event.payload || {};

  switch (event.type) {
    case 'PushEvent': {
      const count = payload.size ?? payload.commits?.length ?? 1;
      const message = payload.commits?.[payload.commits.length - 1]?.message?.split('\n')[0];
      return {
        icon: '⬆',
        text: `Pushed ${count} commit${count === 1 ? '' : 's'} to ${repo}`,
        sub: message,
      };
    }
    case 'CreateEvent':
      if (payload.ref_type === 'repository') return { icon: '✨', text: `Created repository ${repo}` };
      if (payload.ref_type === 'branch') return { icon: '🌿', text: `Created branch ${payload.ref} in ${repo}` };
      if (payload.ref_type === 'tag') return { icon: '🏷', text: `Tagged ${payload.ref} in ${repo}` };
      return { icon: '✨', text: `Created ${payload.ref_type} in ${repo}` };
    case 'PullRequestEvent':
      return { icon: '🔀', text: `${payload.action} a pull request in ${repo}`, sub: payload.pull_request?.title };
    case 'IssuesEvent':
      return { icon: '🐛', text: `${payload.action} an issue in ${repo}`, sub: payload.issue?.title };
    case 'WatchEvent':
      return { icon: '⭐', text: `Starred ${repo}` };
    case 'ForkEvent':
      return { icon: '🍴', text: `Forked ${repo}` };
    case 'ReleaseEvent':
      return { icon: '🚀', text: `Published release ${payload.release?.tag_name || ''} for ${repo}` };
    case 'PublicEvent':
      return { icon: '🌐', text: `Made ${repo} public` };
    default:
      return { icon: '📦', text: `${event.type.replace('Event', '')} activity in ${repo}` };
  }
}

export function useGitHubActivity(username, limit = 6) {
  const [state, setState] = useState({ items: [], loading: true, error: null });

  useEffect(() => {
    let cancelled = false;

    const applyEvents = (events) => {
      const items = events
        .slice(0, limit)
        .map((event) => ({
          id: event.id,
          time: timeAgo(event.created_at),
          ...describeEvent(event),
        }));
      if (!cancelled) setState({ items, loading: false, error: null });
    };

    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const { events, cachedAt } = JSON.parse(cached);
        if (Date.now() - cachedAt < CACHE_TTL_MS) {
          applyEvents(events);
          return () => {
            cancelled = true;
          };
        }
      }
    } catch {
      // Ignore cache read errors — fall through to a live fetch
    }

    fetch(`https://api.github.com/users/${username}/events/public?per_page=${limit}`)
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);
        return res.json();
      })
      .then((events) => {
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ events, cachedAt: Date.now() }));
        } catch {
          // sessionStorage can be unavailable (private browsing) — non-fatal
        }
        applyEvents(events);
      })
      .catch((error) => {
        if (!cancelled) setState({ items: [], loading: false, error: error.message });
      });

    return () => {
      cancelled = true;
    };
  }, [username, limit]);

  return state;
}
