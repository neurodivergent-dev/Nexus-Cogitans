
export type ContentType = 'essay' | 'poem' | 'note';

export interface Note {
  id: string;
  title: string;
  content: string;
  type: ContentType;
  tags: string[];
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
  excerpt: string;
}

// git
