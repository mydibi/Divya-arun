# Arun & Divya — Wedding Invitation

A mobile-first animated wedding invitation built with React and Vite. It includes an envelope-opening cover, invitation details, event timeline, and Google Maps direction links.

## Wedding details included
- Wedding ceremony: 15 January 2027 — Guruvayoor Temple
- Wedding function: Vishnu Inn, East Nada, Guruvayoor — 12:10 PM to 12:30 PM
- Reception: 17 January 2027 — Sabaris Convention Centre, Haripad — 5:00 PM onwards

## Run locally
```bash
npm install
npm run dev
```

## Build for deployment
```bash
npm run build
```

## Deploy to Vercel
1. Create a new GitHub repository.
2. Upload/push the contents of this project folder to the repository (not the enclosing zip).
3. In Vercel, choose **Add New → Project** and import that GitHub repository.
4. Vercel should detect Vite automatically. Use `npm run build` as the build command and `dist` as the output directory.
5. Click **Deploy**.

No environment variables are required. The map links open Google Maps searches; verify the exact venue pins before sharing the invitation publicly.
