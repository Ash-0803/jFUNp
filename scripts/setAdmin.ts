import admin from "firebase-admin";

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert({
    projectId: process.env.FIREBASE_PROJECT_ID || "jfunp-859f2",
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
});

async function setAdminRole() {
  const uid = "HARSHIT_UID"; // Replace with Harshit's actual UID

  try {
    await admin.auth().setCustomUserClaims(uid, { admin: true });
    console.log("Admin role set successfully for user:", uid);

    // Verify the custom claims
    const user = await admin.auth().getUser(uid);
    console.log("Custom claims:", user.customClaims);
  } catch (error) {
    console.error("Error setting admin role:", error);
  }
}

setAdminRole().then(() => {
  process.exit(0);
});
