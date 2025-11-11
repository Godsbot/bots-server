# Backend (Express + Socket.IO + JWT)
This lightweight backend is designed to run on Render.com / Railway / any Node host.

## Run locally
1. cd backend
2. npm install
3. ADMIN_USER=monster ADMIN_PASS=monster@5656 JWT_SECRET=change_me npm start

The server exposes:
- POST /auth/login  (body: { username, password }) -> { access_token }
- Socket.IO on same host (connect with auth token)

## Deploy on Render
- Create a new Web Service in Render, point to this repo's `backend` folder.
- Build command: `npm install`
- Start command: `npm start`
- Set environment variables: ADMIN_USER, ADMIN_PASS, JWT_SECRET, PORT (optional)
