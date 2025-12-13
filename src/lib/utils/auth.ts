import { adminAuth, adminDb } from "@/lib/firebase/admin";

export async function verifyAuthToken(token: string) {
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    return decoded;
  } catch (error) {
    console.error("Error verifying auth token:", error);
    return null;
  }
}

export async function isAdmin(uid: string): Promise<boolean> {
  try {
    const user = await adminAuth.getUser(uid);
    return user.customClaims?.admin === true;
  } catch (error) {
    console.error("Error checking admin status:", error);
    return false;
  }
}

export async function isTeamLead(
  uid: string,
  teamId: string
): Promise<boolean> {
  try {
    const teamDoc = await adminDb.collection("teams").doc(teamId).get();
    if (!teamDoc.exists) return false;
    return teamDoc.data()?.leadId === uid;
  } catch (error) {
    console.error("Error checking team lead status:", error);
    return false;
  }
}
