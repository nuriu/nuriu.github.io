import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postPath, summary } from '../lib/blog';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: 'Nuri Uzunoğlu — Blog',
    description: 'Programming articles in Turkish.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: summary(post),
      link: postPath(post),
    })),
    customData: '<language>tr</language>',
  });
}
