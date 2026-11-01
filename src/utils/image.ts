/**
 * Convert relative image path from backend to full URL
 * Backend returns: /static/images/{filename}
 * This converts to: http://localhost:3000/static/images/{filename}
 */
export function getFullImageUrl(relativePath: string | null): string {
  if (!relativePath) return '';
  if (/^https?:\/\//i.test(relativePath)) return relativePath;

  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  if (!baseUrl) return relativePath;
  
  // Strip /api/v1 suffix to get host
  const host = baseUrl.replace(/\/api\/v[0-9]+$/, '');
  
  // Ensure relative path starts with /
  const path = relativePath.startsWith('/') ? relativePath : `/${relativePath}`;
  
  return `${host}${path}`;
}
