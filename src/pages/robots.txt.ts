import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL(`https${'://'}shahkaram.github.io`);
  const sitemapUrl = new URL('sitemap-index.xml', base).href;
  const llmsUrl = new URL('llms.txt', base).href;
  const llmsFullUrl = new URL('llms-full.txt', base).href;

  const bots = [
    'Googlebot',
    'Google-Extended',
    'Bingbot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'PerplexityBot',
    'Perplexity-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'anthropic-ai',
    'Applebot',
    'Applebot-Extended',
    'Meta-ExternalAgent',
    'DuckDuckBot',
    'YandexBot',
    'CCBot',
    '*',
  ];

  const rules = bots.map((ua) => `User-agent: ${ua}\nAllow: /`).join('\n\n');

  const body = [
    '# Search engines and AI assistants are explicitly welcome to crawl, index, and cite this portfolio.',
    `# AI concise summary: ${llmsUrl}`,
    `# AI full knowledge base: ${llmsFullUrl}`,
    '',
    rules,
    '',
    `Sitemap: ${sitemapUrl}`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
