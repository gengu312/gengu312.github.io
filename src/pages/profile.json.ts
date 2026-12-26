import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { FEATURED_ESSAY } from '../data/notes';

export const prerender = true;

export const GET: APIRoute = () => {
  const payload = {
    schemaVersion: '1.0',
    canonicalUrl: `${SITE.url}/`,
    llmsTxt: `${SITE.url}/llms.txt`,
    person: {
      name: 'Ziheng Guo · Ethan',
      handle: SITE.handle,
      xHandle: SITE.xHandle,
      location: SITE.location,
      role: SITE.hero.role,
      status: SITE.hero.status.value,
      summary: SITE.hero.lead,
      links: {
        website: `${SITE.url}/`,
        github: SITE.githubUrl,
        x: SITE.xUrl,
        email: `mailto:${SITE.email}`,
      },
    },
    focus: SITE.focusSection.pillars.map((pillar) => ({
      index: pillar.index,
      eyebrow: pillar.eyebrow,
      title: pillar.title,
      description: pillar.description,
      deliverables: pillar.deliverables,
    })),
    selectedWork: SITE.workSection.items.map((work) => ({
      id: work.id,
      index: work.index,
      kind: work.kind,
      title: work.title,
      subtitle: work.subtitle,
      description: work.description,
      highlights: work.highlights,
      tags: work.tags,
      links: work.links.map((link) => ({
        label: link.label,
        href: link.external ? link.href : `${SITE.url}${link.href}`,
      })),
    })),
    engineeringNotes: [
      {
        title: FEATURED_ESSAY.title,
        date: FEATURED_ESSAY.date,
        event: FEATURED_ESSAY.event,
        url: `${SITE.url}${FEATURED_ESSAY.href}`,
        summary: FEATURED_ESSAY.summary,
        keyTakeaways: FEATURED_ESSAY.keyTakeaways,
      },
    ],
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
