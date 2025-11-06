// grade-model.js
import { db } from "./firebase-config.js";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const mahasiswaRef = collection(db, "mahasiswa");

export async function getAllData() {
  const snapshot = await getDocs(mahasiswaRef);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

export async function addData(mahasiswa) {
  await addDoc(mahasiswaRef, mahasiswa);
}

export async function deleteData(id) {
  const docRef = doc(db, "mahasiswa", id);
  await deleteDoc(docRef);
}

export async function updateData(id, dataBaru) {
  const docRef = doc(db, "mahasiswa", id);
  await updateDoc(docRef, dataBaru);
}
