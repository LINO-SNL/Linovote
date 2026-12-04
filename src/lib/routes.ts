import { normalizeEventCode } from './validation';

function getBasePath(): string {
  const raw = import.meta.env.BASE_URL || '/';
  if (!raw || raw === './' || raw === '/') return '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function toBrowserUrl(internalPath: string): string {
  const base = getBasePath();
  if (!internalPath || internalPath === '/') return base;
  if (internalPath === '/dashboard') return `${base}?page=dashboard`;
  if (internalPath === '/vote') return `${base}?page=vote`;

  const voteMatch = internalPath.match(/^\/vote\/([a-zA-Z0-9]+)\/?$/);
  if (voteMatch) {
    return `${base}?vote=${normalizeEventCode(voteMatch[1])}`;
  }

  const screenMatch = internalPath.match(/^\/screen\/(invite|results|clean)\/([a-zA-Z0-9]+)\/?$/);
  if (screenMatch) {
    return `${base}?screen=${screenMatch[1]}&code=${normalizeEventCode(screenMatch[2])}`;
  }

  return internalPath;
}

export function buildShareUrl(internalPath: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin}${toBrowserUrl(internalPath)}`;
}

export function fromBrowserLocation(pathname: string, search: string): string {
  const base = getBasePath();
  let normalizedPath = pathname || '/';
  if (base !== '/') {
    const baseNoTrailing = base.slice(0, -1);
    if (normalizedPath === baseNoTrailing || normalizedPath === base) {
      normalizedPath = '/';
    } else if (normalizedPath.startsWith(base)) {
      normalizedPath = `/${normalizedPath.slice(base.length)}`;
    }
  }

  const params = new URLSearchParams(search);

  const screen = params.get('screen');
  const code = params.get('code');
  if (
    (screen === 'invite' || screen === 'results' || screen === 'clean') &&
    code
  ) {
    return `/screen/${screen}/${normalizeEventCode(code)}`;
  }

  const voteCode = params.get('vote');
  if (voteCode) {
    return `/vote/${normalizeEventCode(voteCode)}`;
  }

  const page = params.get('page');
  if (page === 'dashboard') return '/dashboard';
  if (page === 'vote') return '/vote';

  if (code && (normalizedPath === '/' || normalizedPath === '')) {
    return `/vote/${normalizeEventCode(code)}`;
  }

  return normalizedPath || '/';
}
