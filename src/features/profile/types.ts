export type UserProfile = {
  id: string;
  name: string;
  handle: string;
  avatarUri: string | null;
  coverUri: string | null;
  bio: string;
  location: string;
  followerCount: number;
  followingCount: number;
  postCount: number;
  joinedDate: string;
};

export type TaggedUser = {
  id: string;
  name: string;
  avatarUri: string;
};

export type ProfilePost = {
  id: string;
  imageUri: string;
  aspectRatio: number;
  locationName: string;
  caption: string;
  likeCount: number;
  commentCount: number;
  taggedUsers: TaggedUser[];
};
