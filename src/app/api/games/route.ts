import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { gameService, activityLogService } from "@/lib/firebase/admin-utils";
import { verifyAuthToken, isAdmin } from "@/lib/utils/auth";
import { Game } from "@/types";

export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.split("Bearer ")[1];

    if (!token) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    const decoded = await verifyAuthToken(token);
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    const games = await adminDb.collection("games").get();
    return NextResponse.json(games.docs.map((doc) => doc.data()));
  } catch (error) {
    console.error("Error fetching games:", error);
    return NextResponse.json(
      { error: "Failed to fetch games" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.split("Bearer ")[1];

    if (!token) {
      return NextResponse.json({ error: "No token provided" }, { status: 401 });
    }

    const decoded = await verifyAuthToken(token);
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    // Verify admin access
    const adminCheck = await isAdmin(decoded.uid);
    if (!adminCheck) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const gameData: Omit<Game, "id" | "createdAt"> = await request.json();

    // Validate required fields
    if (!gameData.name || !gameData.teamIds || gameData.teamIds.length === 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const game = await gameService.createGame(gameData);

    // Log activity
    await activityLogService.logActivity({
      actorId: decoded.uid,
      action: "created",
      entityType: "game",
      entityId: game.id,
    });

    return NextResponse.json(game, { status: 201 });
  } catch (error) {
    console.error("Error creating game:", error);
    return NextResponse.json(
      { error: "Failed to create game" },
      { status: 500 }
    );
  }
}
