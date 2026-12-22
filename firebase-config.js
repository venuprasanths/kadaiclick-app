/* KadaiClick Firebase config — PLACEHOLDER (Phase 4 preview)
   No real keys here. Nothing is connected yet, no money spent.

   To switch ON real Google login (needs Venu approval + his Google login):
   1. Go to https://console.firebase.google.com and create a free project
      (suggested name: kadaiclick-app) on your-admin-email@example.com.
   2. Add a Web app, copy its config values into KC_FIREBASE_CONFIG below.
      (These web config values are not passwords, but only Venu should paste
       them in, after creating the project himself.)
   3. In Firebase Console: Authentication -> Sign-in method -> enable
      Google and Email/Password. Add the app domain under Authorized domains.
   4. Firestore: create database, then set rules so only the admin account
      can read leads/orders (rules to be written and tested before go-live).

   WhatsApp code login: set KC_OTP_ENDPOINT to our server URL when the
   WhatsApp Business API / OTP service is approved and cost-checked.
   The server must expose POST /send {phone} and POST /verify {phone,code}
   and must never return the code to the app.
   Until then it stays empty and the app shows a clearly-labelled
   SAMPLE test code in preview only. */
window.KC_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
window.KC_OTP_ENDPOINT = "";
