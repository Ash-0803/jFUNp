import { Timestamp } from "firebase/firestore";

export interface Payment {
  id: string;
  gameId: string;
  userId: string;
  amount: number;
  status: "pending" | "paid" | "failed";
  transactionId?: string;
  createdAt: Timestamp;
}
