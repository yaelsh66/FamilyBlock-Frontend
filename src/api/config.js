const trimTrailingSlash = (value) => value.replace(/\/+$/, '');

export const BACKEND_ORIGIN = trimTrailingSlash(import.meta.env.VITE_BACKEND_URL || '');

if (!BACKEND_ORIGIN) {
  console.warn('VITE_BACKEND_URL is not configured. Backend API calls will use relative /api paths.');
}

export const backendApiUrl = (path = '') => {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${BACKEND_ORIGIN}/api${normalizedPath}`;
};
