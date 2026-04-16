export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  image_url?: string;
  stack: string[];
  duration: string;
  development_time?: string;
  nota_privacidad?: string;
  categorySlug?: string;
  categories?: {
    slug: string;
  };
  priority: number;
  date: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}
