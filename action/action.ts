"use server"

import { auth } from "@clerk/nextjs/server";
import { adminDb } from "../firebase-admin";
import liveblocks from "../lib/liveblocks";


 export async function createNewDocument() {
    const { userId } = await auth();

  if (!userId) {
    throw new Error("ยังไม่ได้เข้าสู่ระบบ");
  }
    
  const { sessionClaims } = await auth();

  const docCollectionRef = adminDb.collection("documents")
  const docRef = await docCollectionRef.add({
    title: "New Document",
  })

    if (!sessionClaims?.email) {
  throw new Error("ไม่พบ email ใน sessionClaims");
    }
    await adminDb.collection("users").doc(sessionClaims.email).collection
    ("rooms").doc(docRef.id).set({
        userId: sessionClaims.email,
        role: "owner",
        createdAt: new Date(),
        roomId: docRef.id
    })
    return { docId: docRef.id };
 }

export async function deleteDocument(roomId: string) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("ยังไม่ได้เข้าสู่ระบบ");
  }

  console.log("deleteDocument", roomId)

  try {
    // delete the focument reference itself
    await adminDb.collection("documents").doc(roomId).delete()
    
    const query =  await adminDb
    .collectionGroup("rooms")
    .where("roomId", "==", roomId)
    .get()

    const batch = adminDb.batch()

    // delete the room reference in the users collection for every user in the room
    query.docs.forEach((doc) => {
      batch.delete(doc.ref)
    })

    await batch.commit()
    
    // delete the room in liveblocks
    await liveblocks.deleteRoom(roomId)
    return { success: true }

  } catch (error) {
    console.error(error)
    return { success: false }
  }
}

export async function inviteUserToDocument(roomId: string, email: string)
{
  const { userId } = await auth();

  if (!userId) {
    throw new Error("ยังไม่ได้เข้าสู่ระบบ");
  }

  console.log("inviteUserToDocument", roomId, email)

  try {
    await adminDb
    .collection("users")
    .doc(email)
    .collection("rooms")
    .doc(roomId)
    .set({
      userId: email,
      role: "editor",
      createdAt: new Date(),
      roomId,
    })

    return { success: true }
    
  } catch (error) {
    console.error(error)
    return { success: false }
  }
}
