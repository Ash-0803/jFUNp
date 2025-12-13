import { NextResponse } from "next/server";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { serverTimestamp } from "firebase/firestore";
import { User } from "@/types";

export async function POST(request: Request) {
  try {
    const { uid, email, displayName } = await request.json();

    if (!uid || !email) {
      return NextResponse.json(
        { error: "UID and email are required" },
        { status: 400 }
      );
    }

    // Create user document in Firestore
    const userRef = adminDb.collection("users").doc(uid);
    const user: User = {
      id: uid,
      email,
      displayName: displayName || "",
      stats: {
        points: 0,
        gamesPlayed: 0,
        gamesWon: 0,
        playerOfTheMatch: 0,
      },
      createdAt: serverTimestamp() as any,
      updatedAt: serverTimestamp() as any,
    };

    await userRef.set(user);

    return NextResponse.json({
      message: "User created successfully",
      user: user,
    });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Failed to create user" },
      { status: 500 }
    );
  }
}
