import { Timestamp } from "firebase/firestore";

export interface Objection {
  id: string;
  gameId: string;
  teamId: string;
  raisedBy: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
  createdAt: Timestamp;
}
