import { adminDb } from "./admin";
import { serverTimestamp } from "firebase/firestore";
import {
  User,
  Team,
  Game,
  Score,
  Objection,
  Payment,
  ActivityLog,
  Notification,
  Availability,
} from "@/types";

// User Operations
export const userService = {
  async createUser(
    userData: Omit<User, "id" | "createdAt" | "updatedAt">
  ): Promise<User> {
    const userRef = adminDb.collection("users").doc();
    const user: User = {
      ...userData,
      id: userRef.id,
      stats: userData.stats || {
        points: 0,
        gamesPlayed: 0,
        gamesWon: 0,
        playerOfTheMatch: 0,
      },
      createdAt: serverTimestamp() as any,
      updatedAt: serverTimestamp() as any,
    };

    await userRef.set(user);
    return user;
  },

  async updateUser(userId: string, userData: Partial<User>): Promise<void> {
    await adminDb
      .collection("users")
      .doc(userId)
      .update({
        ...userData,
        updatedAt: serverTimestamp() as any,
      });
  },

  async getUser(userId: string): Promise<User | null> {
    const doc = await adminDb.collection("users").doc(userId).get();
    return doc.exists ? (doc.data() as User) : null;
  },
};

// Team Operations
export const teamService = {
  async createTeam(teamData: Omit<Team, "id" | "createdAt">): Promise<Team> {
    const teamRef = adminDb.collection("teams").doc();
    const team: Team = {
      ...teamData,
      id: teamRef.id,
      createdAt: serverTimestamp() as any,
    };

    await teamRef.set(team);
    return team;
  },

  async getTeam(teamId: string): Promise<Team | null> {
    const doc = await adminDb.collection("teams").doc(teamId).get();
    return doc.exists ? (doc.data() as Team) : null;
  },
};

// Game Operations
export const gameService = {
  async createGame(gameData: Omit<Game, "id" | "createdAt">): Promise<Game> {
    const gameRef = adminDb.collection("games").doc();
    const game: Game = {
      ...gameData,
      id: gameRef.id,
      createdAt: serverTimestamp() as any,
    };

    await gameRef.set(game);
    return game;
  },

  async updateGame(gameId: string, gameData: Partial<Game>): Promise<void> {
    await adminDb.collection("games").doc(gameId).update(gameData);
  },

  async getGame(gameId: string): Promise<Game | null> {
    const doc = await adminDb.collection("games").doc(gameId).get();
    return doc.exists ? (doc.data() as Game) : null;
  },
};

// Score Operations
export const scoreService = {
  async createScore(
    scoreData: Omit<Score, "id" | "createdAt">
  ): Promise<Score> {
    const scoreRef = adminDb.collection("scores").doc();
    const score: Score = {
      ...scoreData,
      id: scoreRef.id,
      createdAt: serverTimestamp() as any,
    };

    await scoreRef.set(score);
    return score;
  },
};

// Activity Log Operations
export const activityLogService = {
  async logActivity(
    data: Omit<ActivityLog, "id" | "createdAt">
  ): Promise<void> {
    const logRef = adminDb.collection("activityLogs").doc();
    const log: ActivityLog = {
      ...data,
      id: logRef.id,
      createdAt: serverTimestamp() as any,
    };

    await logRef.set(log);
  },
};

// Notification Operations
export const notificationService = {
  async createNotification(
    data: Omit<Notification, "id" | "createdAt">
  ): Promise<Notification> {
    const notificationRef = adminDb.collection("notifications").doc();
    const notification: Notification = {
      ...data,
      id: notificationRef.id,
      createdAt: serverTimestamp() as any,
    };

    await notificationRef.set(notification);
    return notification;
  },
};
