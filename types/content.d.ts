// Shapes of the site's content, as returned by lib/content.ts.
//
// Content lives in the repository under /content (see README). The
// `sys` / `fields` nesting is kept from the site's earlier Contentful setup
// so that pages and components did not have to change.

export interface ContentAsset {
  sys: { id: string };
  fields: {
    title: string;
    file: {
      /** Site-relative path, e.g. /cms/abc123/photo.jpg */
      url: string;
    };
  };
}

export interface Category {
  sys: { id: string };
  fields: {
    title: string;
    slug: string;
    description?: string;
    catimage?: ContentAsset;
    showInNavbar?: boolean;
    showInTopic?: boolean;
  };
}

export interface Video {
  sys: { id: string };
  fields: {
    title: string;
    description: string;
    thumbnail?: ContentAsset;
    youtubeUrl: string;
    publishDate: string;
  };
}

export interface NewsItem {
  sys: { id: string };
  fields: {
    title: string;
    slug: string;
    excerpt: string;
    thumbnail?: ContentAsset;
    /** Markdown */
    body: string;
    category: Category[];
    publishDate: string;
    author?: string;
  };
}

export interface Gallery {
  sys: { id: string };
  fields: {
    title: string;
    slug: string;
    images: ContentAsset[];
  };
}

export interface Article extends NewsItem {
  fields: NewsItem["fields"] & {
    featuredOnHomepage?: boolean;
    showInQuranDropdown?: boolean;
    showInHistorySection?: boolean;
  };
}
