# Chat-App

A simple chat application built as a learning project to explore asynchronous programming in Rust (backend) and a React + Vite frontend.

**Status:** Backend implemented (Rust + Axum + Tokio); frontend is functional but still needs work and polish.

Features
- WebSocket-based chat rooms (one room per room_id)
- Minimal React frontend to connect to the backend (Vite)
- Backend written in Rust to practice async programming and WebSocket handling

Motivation

This project was created primarily to gain a better grasp of Rust's asynchronous programming model (using Tokio and async/await) and to experiment with WebSocket handling on the server side. The frontend was implemented to exercise a complete end-to-end flow, but it still requires styling, error handling, and UX improvements.

Repository structure
- `backend/` — Rust server (Axum + Tokio). Contains the WebSocket route at `/ws`.
- `frontend/` — React + Vite app. Main chat UI is in `src/Components/Room/Room.jsx`.

Quick start

1. Run the backend (from project root or inside `backend/`):

```bash
cd backend
cargo run
```

2. Run the frontend (from `frontend/`):

```bash
cd frontend
npm install
npm run dev
```

Open the frontend in your browser (Vite will show the dev URL). The Room component connects to `ws://localhost:3000/ws?room_id=<roomId>`.

Notes / To-do
- Frontend: still needs work — polish UI, add better message formatting, connection/error handling, and user identities.
- Add tests and deployment instructions for production.

Acknowledgements

This repository is a learning project focusing on Rust async programming and using WebSockets to build a real-time chat flow.

If you want me to: run the app, improve the frontend UX, or add tests/config for deployment — tell me which task to do next.
# Chat-App
