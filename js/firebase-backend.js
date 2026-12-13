/**
 * EDUNOVA — Firebase Backend Service (Auth, Firestore & Analytics)
 * Exposes window.EdunovaBackend for login.js and dashboard.js.
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics, isSupported as isAnalyticsSupported } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  query,
  where,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAXpnp0lvGXBMbmb1NZaIOHf5qegTXeoAU",
  authDomain: "edunova-3fe1c.firebaseapp.com",
  projectId: "edunova-3fe1c",
  storageBucket: "edunova-3fe1c.firebasestorage.app",
  messagingSenderId: "11677542652",
  appId: "1:11677542652:web:7dea3edeb719c607e70f79",
  measurementId: "G-3DPQQEB227"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let analytics = null;
isAnalyticsSupported()
  .then((supported) => {
    if (supported) analytics = getAnalytics(app);
  })
  .catch(() => {});

function emailToDocId(email) {
  return String(email || "guest").trim().toLowerCase().replace(/[^a-z0-9]/g, "_");
}

async function upsertStudentProfile(user, fallbackName = "Student") {
  const name = user.displayName || fallbackName || (user.email ? user.email.split("@")[0] : "Student");
  let profile = {
    uid: user.uid,
    name,
    email: user.email || "",
    role: "student",
    sealId: `EDUNOVA-STU-${user.uid.slice(0, 6).toUpperCase()}`,
    department: "Generative AI Track",
    semester: "Active",
    cgpa: "—",
    completedCourses: 0,
    totalCourses: 1,
    coursePct: 0,
    quizAvg: 0,
    status: "Active"
  };

  try {
    const userRef = doc(db, "users", user.uid);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      profile = { ...profile, ...snap.data() };
    } else {
      await setDoc(userRef, { ...profile, createdAt: serverTimestamp() }, { merge: true });
    }
  } catch (e) {
    console.error("[Edunova Firestore] Profile sync failed:", e);
  }
  return profile;
}

window.EdunovaBackend = {
  app,
  auth,
  db,
  getAnalyticsInstance: () => analytics,

  async registerStudent(name, email, password) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (name) {
      await updateProfile(cred.user, { displayName: name });
    }
    return await upsertStudentProfile(cred.user, name);
  },

  async loginStudent(email, password) {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return await upsertStudentProfile(cred.user);
  },

  async loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try {
      const cred = await signInWithPopup(auth, provider);
      return await upsertStudentProfile(cred.user);
    } catch (err) {
      if (err && err.code === "auth/popup-blocked") {
        await signInWithRedirect(auth, provider);
        return null;
      }
      throw err;
    }
  },

  async checkGoogleRedirectResult() {
    const res = await getRedirectResult(auth);
    if (!res || !res.user) return null;
    return await upsertStudentProfile(res.user);
  },

  async sendPasswordReset(email) {
    await sendPasswordResetEmail(auth, email);
  },

  async logout() {
    await signOut(auth);
  },

  async saveStudentCourses(email, courses) {
    if (!email) return;
    const compact = courses.map((c) => ({
      id: c.id,
      completedModules: c.completedModules,
      totalModules: c.totalModules,
      nextLesson: c.nextLesson,
      modules: Array.isArray(c.modules)
        ? c.modules.map((m) => ({
            id: m.id,
            videoCompleted: Boolean(m.videoCompleted),
            quizPassed: Boolean(m.quizPassed),
            bestScore: m.bestScore ?? null
          }))
        : []
    }));
    await setDoc(
      doc(db, "studentProgress", emailToDocId(email)),
      { email, courses: compact, updatedAt: serverTimestamp() },
      { merge: true }
    );
  },

  async loadStudentCourses(email) {
    if (!email) return null;
    const snap = await getDoc(doc(db, "studentProgress", emailToDocId(email)));
    return snap.exists() ? snap.data().courses : null;
  },

  async fetchRegisteredStudents() {
    const q = query(collection(db, "users"), where("role", "==", "student"));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  },

  async saveCompanyData(data) {
    await setDoc(
      doc(db, "companyData", "main"),
      {
        opportunities: data.opportunities || [],
        activities: data.activities || [],
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  },

  async loadCompanyData() {
    const snap = await getDoc(doc(db, "companyData", "main"));
    return snap.exists() ? snap.data() : null;
  }
};
