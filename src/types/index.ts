export interface StoryMilestone {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  iconName: string;
  image?: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  src: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
}

export interface ReasonCard {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
}
