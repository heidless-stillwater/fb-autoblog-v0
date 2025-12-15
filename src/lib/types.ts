export type Post = {
  id: string;
  title: string;
  content: string;
  heroImage: {
    src: string;
    alt: string;
    aiHint: string;
  };
  status: 'live' | 'draft';
  createdAt: string;
  updatedAt: string;
  attachments?: FileAttachment[];
};

export type FileAttachment = {
  id: string;
  name: string;
  url: string;
  size: number; // in bytes
};

export type Media = {
  id: string;
  name: string;
  url: string;
  type: 'image' | 'video' | 'file';
  size: number;
  uploadedAt: string;
};

export type Theme = {
  id: string;
  name: string;
  inspiration: {
    type: 'url' | 'image' | 'prompt';
    value: string;
  };
};
