export type LocationUser = {
  id: string;
  name: string;
  avatarUri: string;
};

export type LocationPost = {
  id: string;
  imageUri: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  content: string;
  likeCount: number;
  commentCount: number;
  repostCount: number;
  createdAt: string;
};

export type MapLocation = {
  id: string;
  name: string;
  imageUri: string;
  latitude: number;
  longitude: number;
  totalPeople: number;
  totalPosts: number;
  category: "cafe" | "restaurant" | "park" | "culture" | "sport" | "other";
  recentUsers: LocationUser[];
  recentPosts: LocationPost[];
};
