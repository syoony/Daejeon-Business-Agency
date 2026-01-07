
export interface NewsPost {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'notice' | 'news' | 'support';
  imageUrl?: string;
}

export interface SiteConfig {
  agencyName: string;
  primaryColor: string;
  accentColor: string;
  heroTitle: string;
  heroSubtitle: string;
}

export type ViewState = 'home' | 'intro' | 'business' | 'news' | 'admin';
