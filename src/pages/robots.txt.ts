import type { APIRoute } from 'astro';
import { client } from '../config/client';

// Note: crawlers only read robots.txt at the root of a domain
// (custom domain or <owner>.github.io). On github.io/<repo>/ it has no effect.
export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '') + '/';
  const lines = ['User-agent: *', 'Allow: /'];
  if (site && !client.seo.noindex) {
    lines.push('', `Sitemap: ${new URL(base + 'sitemap.xml', site).href}`);
  }
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
