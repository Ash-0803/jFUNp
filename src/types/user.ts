import { Timestamp } from "firebase/firestore";

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  teamId?: string;

  stats: {
    points: number;
    gamesPlayed: number;
    gamesWon: number;
    playerOfTheMatch: number;
  };

  createdAt: Timestamp;
  updatedAt: Timestamp;
}
