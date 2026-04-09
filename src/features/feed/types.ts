export type User = {
  id: string;
  name: string;
  handle: string;
  avatarUri: string | null;
};

export type PostImage = {
  uri: string;
  width: number;
  height: number;
};

export type Post = {
  id: string;
  author: User;
  content: string;
  images: PostImage[];
  companions: User[];
  location?: string;
  likeCount: number;
  commentCount: number;
  repostCount: number;
  isLiked: boolean;
  isBookmarked: boolean;
  createdAt: string;
};
