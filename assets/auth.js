// VU Edu Tech — Firebase Auth frontend (plain JS, Firebase compat SDK 10.x).
// Auth state is managed by Firebase Auth (persisted in IndexedDB by the
// SDK). This file itself stores nothing auth-related in the browser,
// and no password is ever stored or logged by the site.
//
// Pages include this file AFTER the Firebase SDK scripts and
// /assets/firebase-config.js:
//   <script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script>
//   <script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-auth-compat.js"></script>
//   <script src="/assets/firebase-config.js"></script>
//   <script src="/assets/auth.js" defer></script>
//
// - Every page with the site nav: Login / Sign Up / Dashboard / Logout
//   visibility is updated by onAuthStateChanged (elements marked
//   data-auth="logged-in" / data-auth="logged-out").
// - Auth forms (login, signup, forgot, reset): wire with
//   VUAuth.bindAuthForm(formId, action, onSuccess) where action is one of
//   "login" | "signup" | "forgot" | "reset" — see each page.
// - Dashboard page: call VUAuth.requireAuth() to redirect logged-out users.
//
// Until real Firebase config values are pasted into
// /assets/firebase-config.js, every auth action shows a clear
// "not set up yet" message instead of failing silently.
(function () {
  "use strict";

  var configured = window.VUEDUTECH_FIREBASE_CONFIGURED === true;
  var sdkLoaded = typeof window.firebase !== "undefined" && !!window.firebase.auth;
  var auth = configured && sdkLoaded ? window.firebase.auth() : null;

  if (auth) {
    try {
      auth.setPersistence(window.firebase.auth.Auth.Persistence.LOCAL);
    } catch (e) {
      /* persistence defaults apply */
    }
  }

  function showMessage(text, isError) {
    var el = document.getElementById("auth-message");
    if (!el) return;
    el.classList.remove("d-none", "alert-success", "alert-danger");
    el.classList.add(isError ? "alert-danger" : "alert-success");
    el.textContent = text;
  }

  function friendlyError(err) {
    var code = (err && err.code) || "";
    var messages = {
      "auth/email-already-in-use": "An account with this email already exists. Try logging in instead.",
      "auth/invalid-email": "That email address does not look valid.",
      "auth/weak-password": "Password must be at least 6 characters.",
      "auth/wrong-password": "Incorrect email or password.",
      "auth/user-not-found": "Incorrect email or password.",
      "auth/invalid-credential": "Incorrect email or password.",
      "auth/too-many-requests": "Too many attempts. Please wait a while and try again.",
      "auth/network-request-failed": "Network error. Check your connection and try again.",
      "auth/expired-action-code": "This reset link has expired. Request a new one.",
      "auth/invalid-action-code": "This reset link is invalid. Request a new one.",
      "auth/user-disabled": "This account has been disabled.",
    };
    return messages[code] || (err && err.message) || "Something went wrong. Please try again.";
  }

  function requireConfigured() {
    if (!configured) {
      showMessage(
        "Login is not set up yet — the site owner still needs to add the Firebase project details. Please try again later.",
        true
      );
      return false;
    }
    if (!auth) {
      showMessage("Could not load the sign-in service. Check your connection and try again.", true);
      return false;
    }
    return true;
  }

  function formValues(form) {
    var out = {};
    var els = form.querySelectorAll("input[name]");
    els.forEach(function (el) {
      out[el.name] = el.value.trim();
    });
    return out;
  }

  // Nav: elements marked data-auth="logged-in" are shown only when
  // logged in; data-auth="logged-out" only when logged out.
  function updateNav(user) {
    document.querySelectorAll("[data-auth]").forEach(function (el) {
      var want = el.getAttribute("data-auth");
      el.hidden = want === "logged-in" ? !user : !!user;
    });
    document.querySelectorAll("[data-user-name]").forEach(function (el) {
      el.textContent = user ? user.displayName || user.email : "";
    });
  }

  function initNav() {
    if (!auth) {
      updateNav(null); // not configured / SDK missing: show logged-out nav
      return;
    }
    auth.onAuthStateChanged(updateNav);
  }

  function bindLogout() {
    document.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-logout]") : null;
      if (!el) return;
      e.preventDefault();
      if (!requireConfigured()) return;
      auth.signOut().then(function () {
        window.location.href = "/";
      });
    });
  }

  function bindAuthForm(formId, action, onSuccess) {
    var form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!requireConfigured()) return;
      var v = formValues(form);
      var btn = form.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;

      var done = function (msg) {
        if (btn) btn.disabled = false;
        if (msg) showMessage(msg, false);
        if (onSuccess) onSuccess();
      };
      var fail = function (err) {
        if (btn) btn.disabled = false;
        showMessage(friendlyError(err), true);
      };

      if (action === "login") {
        auth.signInWithEmailAndPassword(v.email, v.password).then(done).catch(fail);
      } else if (action === "signup") {
        if (v.password !== v.confirmPassword) {
          if (btn) btn.disabled = false;
          showMessage("Passwords do not match.", true);
          return;
        }
        auth
          .createUserWithEmailAndPassword(v.email, v.password)
          .then(function (cred) {
            return cred.user.updateProfile({ displayName: v.name || "" });
          })
          .then(done)
          .catch(fail);
      } else if (action === "forgot") {
        // Generic message either way, so the page does not reveal
        // whether an email has an account.
        auth
          .sendPasswordResetEmail(v.email)
          .then(function () {
            done("If an account exists for this email, a password reset link has been sent.");
          })
          .catch(function (err) {
            if (err && err.code === "auth/user-not-found") {
              done("If an account exists for this email, a password reset link has been sent.");
            } else {
              fail(err);
            }
          });
      } else if (action === "reset") {
        // Firebase's reset email links to /join-us/reset/?oobCode=...
        var params = new URLSearchParams(window.location.search);
        var code = v.token || params.get("oobCode") || params.get("token") || "";
        if (!code) {
          if (btn) btn.disabled = false;
          showMessage("This reset link is missing its code. Request a new reset link.", true);
          return;
        }
        if (v.password !== v.confirmPassword) {
          if (btn) btn.disabled = false;
          showMessage("Passwords do not match.", true);
          return;
        }
        auth
          .confirmPasswordReset(code, v.password)
          .then(function () {
            done("Password reset. You can now log in with your new password.");
          })
          .catch(fail);
      }
    });
  }

  // Dashboard guard: redirect logged-out users to login, otherwise fill
  // the dashboard fields (ids used by join-us/dashboard/index.html).
  function requireAuth() {
    if (!configured || !auth) {
      window.location.href = "/join-us/login/?next=/join-us/dashboard/";
      return;
    }
    auth.onAuthStateChanged(function (user) {
      if (!user) {
        window.location.href = "/join-us/login/?next=/join-us/dashboard/";
        return;
      }
      var name = document.getElementById("dashboard-name");
      var email = document.getElementById("dashboard-email");
      var since = document.getElementById("dashboard-since");
      if (name) name.textContent = user.displayName || user.email;
      if (email) email.textContent = user.email;
      if (since) {
        var created = user.metadata && user.metadata.creationTime;
        since.textContent = created ? new Date(created).toLocaleDateString() : "—";
      }
      updateNav(user);
    });
  }

  // Fill the hidden reset-token field from the URL (?oobCode=...), so the
  // reset form works even if it is submitted without JS reading the URL.
  function fillResetToken() {
    var input = document.getElementById("reset-token");
    if (!input) return;
    var params = new URLSearchParams(window.location.search);
    input.value = params.get("oobCode") || params.get("token") || "";
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    bindLogout();
    fillResetToken();
  });

  window.VUAuth = { bindAuthForm: bindAuthForm, requireAuth: requireAuth };
})();
