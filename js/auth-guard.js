/* ═══════════════════════════════════════════════════════════════
   auth-guard.js — Enactus ISIMG (Improved Version)
═══════════════════════════════════════════════════════════════ */

"use strict";

const AuthGuard = (() => {

  /* =========================
     Helpers
  ========================= */

  const getUserData = async (uid) => {
    const doc = await db.collection("users").doc(uid).get();
    return doc.exists ? doc.data() : null;
  };

  const redirect = (url) => {
    window.location.href = url;
  };

  /* =========================
     Admin Guard
  ========================= */
  const requireAdmin = (callback) => {
    auth.onAuthStateChanged(async (user) => {
      try {
        if (!user) return redirect("login.html");

        const data = await getUserData(user.uid);

        if (!data || data.role !== "admin") {
          return redirect("member.html");
        }

        callback(user, data);

      } catch (err) {
        console.error("[AuthGuard.requireAdmin]", err.message);
        redirect("login.html");
      }
    });
  };

  /* =========================
     Member Guard
  ========================= */
  const requireMember = (callback) => {
    auth.onAuthStateChanged(async (user) => {
      try {
        if (!user) return redirect("login.html");

        const data = await getUserData(user.uid);

        if (!data) {
          await auth.signOut();
          return redirect("login.html");
        }

        if (data.role === "admin") {
          return redirect("admin.html");
        }

        callback(user, data);

      } catch (err) {
        console.error("[AuthGuard.requireMember]", err.message);
        redirect("login.html");
      }
    });
  };

  /* =========================
     Login Guard
  ========================= */
  const redirectIfLoggedIn = () => {
    auth.onAuthStateChanged(async (user) => {
      try {
        if (!user) return;

        const data = await getUserData(user.uid);
        if (!data) return;

        if (data.role === "admin") {
          return redirect("admin.html");
        }

        if (data.status === "approved" || data.status === "interview") {
          return redirect("member.html");
        }

      } catch (err) {
        console.warn("[AuthGuard.redirectIfLoggedIn]", err.message);
      }
    });
  };

  /* =========================
     Public API
  ========================= */
  return {
    requireAdmin,
    requireMember,
    redirectIfLoggedIn
  };

})();