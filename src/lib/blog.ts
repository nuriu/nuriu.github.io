import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Newest first. */
export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

const pad = (n: number) => String(n).padStart(2, '0');

/** The address the post had on the old site: /2016/03/13/slug/ */
export function postParams({ id, data: { date } }: Post) {
  return { year: String(date.getUTCFullYear()), month: pad(date.getUTCMonth() + 1), day: pad(date.getUTCDate()), slug: id };
}

export function postPath(post: Post) {
  const { year, month, day, slug } = postParams(post);
  return `/${year}/${month}/${day}/${slug}/`;
}

export const formatDate = (date: Date, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  date.toLocaleDateString('tr-TR', { timeZone: 'UTC', ...options });

/** The description, or the start of the first paragraph that says something. */
export function summary(post: Post) {
  if (post.data.description) return post.data.description;
  const text = (post.body ?? '')
    .replace(/```[\s\S]*?```/g, '')
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find((block) => block.length >= 40 && !/^(#|!\[|-|\||<|`|\{%)/.test(block)) ?? '';
  const plain = text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`]/g, '').replace(/\s+/g, ' ');
  return plain.length > 160 ? `${plain.slice(0, 157).trimEnd()}…` : plain;
}
