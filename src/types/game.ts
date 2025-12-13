import { Timestamp } from "firebase/firestore";

export interface Game {
  id: string;
  name: string;
  status: "created" | "started" | "ended";
  teamIds: string[];
  hasTimer: boolean;
  rules?: string;
  startedAt?: Timestamp;
  endedAt?: Timestamp;
  createdAt: Timestamp;
}
