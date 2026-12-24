import type { APIRoute } from 'astro';
import {
  buildPersonNode,
  buildPublishedWorksNodes,
  buildWebsiteNode,
  schemaContext,
} from '../data/schema';

export const GET: APIRoute = () => {
  const graph = {
    '@context': schemaContext,
    '@graph': [
      buildPersonNode(),
      buildWebsiteNode(),
      ...buildPublishedWorksNodes(),
    ],
  };

  return new Response(JSON.stringify(graph, null, 2), {
    headers: { 'Content-Type': 'application/ld+json; charset=utf-8' },
  });
};
