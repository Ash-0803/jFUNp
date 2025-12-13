export interface Availability {
  id: string; // userId_gameId
  userId: string;
  gameId: string;
  status: "available" | "not_available";
}
