import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";

export async function POST(request: Request) {
  try {
    const { uid, role } = await request.json();

    if (!uid || !role) {
      return NextResponse.json(
        { error: "UID and role are required" },
        { status: 400 }
      );
    }

    // Set custom claims
    await adminAuth.setCustomUserClaims(uid, { admin: role === "admin" });

    // Verify the custom claims
    const user = await adminAuth.getUser(uid);

    return NextResponse.json({
      message: `Admin role set for user: ${uid}`,
      customClaims: user.customClaims,
    });
  } catch (error) {
    console.error("Error setting admin role:", error);
    return NextResponse.json(
      { error: "Failed to set admin role" },
      { status: 500 }
    );
  }
}
