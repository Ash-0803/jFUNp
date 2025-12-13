import { Timestamp } from "firebase/firestore";

export interface Team {
  id: string;
  name: string;
  leadId: string;
  memberIds: string[];
  createdAt: Timestamp;
}
