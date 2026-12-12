// Schema.org JSON-LD helpers. Everything in the output is also visible on the page.
import type { Faq } from './faq';
import type { Post } from './posts';
import { absoluteUrl, ORIGIN, SITE } from './site';
import { postHref } from './taxonomy';

export interface Crumb {
  readonly label: string;
  /** Public path (with base path) or absolute URL. */
  readonly href: string;
}

type Ld = Record<string, unknown>;

export function breadcrumbLd(crumbs: readonly Crumb[]): Ld {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: new URL(crumb.href || '/', ORIGIN).href,
    })),
  };
}

export function articleLd(post: Post): Ld {
  const url = absoluteUrl(postHref(post.slug));
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: SITE.locale.replace('_', '-'),
    author: { '@type': 'Person', name: post.author },
    publisher: { '@type': 'Organization', name: SITE.publisher, url: `${ORIGIN}/` },
    image: absoluteUrl(`/${SITE.ogImage}`),
    keywords: post.tags.join(', '),
  };
}

export function faqLd(faqs: readonly Faq[]): Ld {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
