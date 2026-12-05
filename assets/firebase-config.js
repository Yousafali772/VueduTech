// VU Edu Tech — Firebase web config (client-side, public identifiers).
//
// HOW TO FILL IN (once the Firebase project exists):
//   Firebase Console -> your project -> Project settings -> "Your apps"
//   -> Web app -> copy the firebaseConfig object and paste the values
//   below, replacing the REPLACE_WITH_... placeholders.
//   Then in Firebase Console -> Authentication -> Sign-in method, enable
//   "Email/Password", and in Authentication -> Settings -> Authorized
//   domains add vuedutech.com (and www.vuedutech.com).
//
// No real values are in this file yet — until they are, the auth pages
// show a clear "login is not set up yet" message instead of failing
// silently. These keys are public client-side identifiers, not secrets,
// but do not invent values here: paste the real ones from the console.
window.VUEDUTECH_FIREBASE_CONFIG = {
  apiKey: "REPLACE_WITH_FIREBASE_API_KEY",
  authDomain: "REPLACE_WITH_FIREBASE_AUTH_DOMAIN",
  projectId: "REPLACE_WITH_FIREBASE_PROJECT_ID",
  storageBucket: "REPLACE_WITH_FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "REPLACE_WITH_FIREBASE_MESSAGING_SENDER_ID",
  appId: "REPLACE_WITH_FIREBASE_APP_ID"
};

(function () {
  "use strict";
  var c = window.VUEDUTECH_FIREBASE_CONFIG;
  var filled =
    !!c &&
    Object.keys(c).every(function (k) {
      return typeof c[k] === "string" && c[k] !== "" && c[k].indexOf("REPLACE_WITH_") !== 0;
    });
  window.VUEDUTECH_FIREBASE_CONFIGURED = filled;
  // firebase-app-compat.js must load before this file; if it has not,
  // auth.js will report Firebase as unavailable instead of crashing.
  if (filled && window.firebase && window.firebase.apps && !window.firebase.apps.length) {
    window.firebase.initializeApp(c);
  }
})();
