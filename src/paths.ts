const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function publicPath(path: string) {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  return `${base}${path}`;
}

export function appPathname() {
  const path = window.location.pathname || '/';
  if (!base) return path;
  if (path === base || path === `${base}/`) return '/';
  if (path.startsWith(`${base}/`)) {
    const rest = path.slice(base.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return path;
}
