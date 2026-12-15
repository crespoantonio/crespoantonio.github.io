import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    lang: z.enum(['es', 'en']),
    slugId: z.string(),
    translationSlug: z.string().optional(),
    category: z.string(),
    readingTime: z.string(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    youtubeId: z.string().optional(),
    spotifyEpisodeId: z.string().optional(),
  }),
});

const media = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/media' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    platform: z.enum(['youtube', 'spotify']),
    lang: z.enum(['es', 'en']),
    status: z.enum(['published', 'coming_soon']).default('coming_soon'),
    seriesOrTag: z.string(),
    duration: z.string().optional(),
    order: z.number().default(10),
    // When published, paste the video ID (e.g. "dQw4w9WgXcQ") or external URL:
    youtubeId: z.string().optional(),
    // When published on Spotify, paste the episode ID (from open.spotify.com/episode/<ID>) or show ID:
    spotifyEpisodeId: z.string().optional(),
    spotifyShowId: z.string().optional(),
    externalUrl: z.string().optional(),
  }),
});

export const collections = { blog, media };
