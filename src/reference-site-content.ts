import home from '@/content/home.json';
import pages from '@/content/pages.json';
import details from '@/content/details.json';

export type ImageRecord = { alt: string | null; src: string | null };
export type LinkRecord = { text: string | null; href: string | null };
export type PageRecord = {
  title: string;
  url: string;
  text: string;
  headings: Array<string | null>;
  images: ImageRecord[];
  links: LinkRecord[];
};

export const homePage = home as PageRecord;
export const standardPages = pages as PageRecord[];
export const detailPages = details as PageRecord[];
export const allPages = [...standardPages, ...detailPages];

export const projectPages = detailPages.filter((page) =>
  new URL(page.url).pathname.startsWith('/project-portfolio/'),
);

export const workPages = detailPages.filter((page) =>
  new URL(page.url).pathname.startsWith('/work-experience/'),
);

export function pagePath(page: PageRecord) {
  return new URL(page.url).pathname;
}

export function findPage(path: string) {
  return allPages.find((page) => pagePath(page) === path);
}

export function assetFor(src: string | null | undefined) {
  if (!src) return null;
  return src.startsWith('/assets/') ? src : null;
}

export function projectImageFor(page: PageRecord) {
  const title = (page.headings.find(Boolean) || page.title).trim().toLowerCase();
  return homePage.images.find((image) => image.alt?.trim().toLowerCase() === title) || page.images.find((image) => assetFor(image.src));
}

export function cleanTitle(title: string) {
  return title
    .replace(/\s*\(Copy\)/gi, '')
    .replace(/ \| Operations & Implementation Specialist$/, '')
    .replace(/ — Devin Pruitt$/, '')
    .replace(/ — Secure$/, '');
}

export function bodyBlocks(page: PageRecord) {
  let text = page.text.trim();

  if (pagePath(page).startsWith('/project-portfolio/')) {
    text = text.replace(/\nPecos-Valley\n[\s\S]*$/, '');
    text = text.replace(/^.*?\nProjects\n/, '');
  }

  if (pagePath(page).startsWith('/work-experience/')) {
    text = text.replace(/\n(?:Previous|Next)\n[\s\S]*$/, '');
  }

  // The imported source sometimes emits adjacent all-caps headings in one text block.
  text = text.replace(/\n(?=[A-Z0-9 .&|–—:'‑-]{4,}\n)/g, '\n\n');

  const headingSet = new Set(
    page.headings.filter(Boolean).map((heading) => heading!.trim().toUpperCase()),
  );

  return text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => ({
      text: block,
      heading: headingSet.has(block.toUpperCase()) || /^[A-Z0-9 .&|–—:'‑-]{4,}$/.test(block),
    }));
}
