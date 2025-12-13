import { Timestamp } from "firebase/firestore";

export interface Score {
  id: string;
  gameId: string;
  teamId: string;
  points: number;
  timerSeconds?: number;
  createdAt: Timestamp;
}
