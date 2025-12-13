import { Timestamp } from "firebase/firestore";

export interface ActivityLog {
  id: string;
  actorId: string;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: Timestamp;
}
