# OneShot — Personalized AI Trip Planner (Prototype)

Features implemented in prototype (minimum viable):
1. Collect user inputs: Budget, trip duration, theme.
2. Generate a sample itinerary using a Vertex AI / Gemini prompt (stub/mock in this prototype).
3. Enrich suggested places using Google Maps Places API and show them on an interactive map.
4. Shareable itinerary (saved to Firestore) and a mock "Book Now" button redirecting to EaseMyTrip.

Tech stack (prototype):
- Frontend: React (Create React App)
- Hosting: Firebase Hosting
- Backend: Firebase Functions (Node.js) — contains Vertex AI / Gemini prompt logic (placeholder)
- Database: Firestore (to store itineraries and shareable IDs)
- Maps: Google Maps JavaScript API (Places & Directions)
