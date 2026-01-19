
export type Category = 'Bunda' | 'Anak' | 'Umum';

export interface Ebook {
  id: string;
  title: string;
  author: string;
  description: string;
  category: Category;
  coverUrl: string;
  fileUrl: string;
  createdAt: string;
  viewCount: number;
}

export interface AppState {
  ebooks: Ebook[];
  searchQuery: string;
  activeCategory: Category | 'Semua';
}
