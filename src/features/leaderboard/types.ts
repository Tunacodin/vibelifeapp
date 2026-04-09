export type LeaderboardEntry = {
  id: string;
  rank: number;
  name: string;
  handle: string;
  avatarUri: string | null;
  points: number;
  postCount: number;
  placeCount: number;
  streak: number;
};
