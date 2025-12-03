# Employee Shift Board

A simple full‑stack app for managing employees and shifts.

- Backend: Node.js, Express, Mongoose, TypeScript
- Frontend: Next.js (App Router), React Query, Tailwind CSS

## Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or cloud connection string)

### Backend

1. Configure environment:
   - Create `Backend/.env` with:
     ```env
     MONGO_URI=mongodb://localhost:27017/shift_board
     JWT_SECRET=supersecret
     PORT=4000
     ```
2. Install and run:
   ```powershell
   cd "Backend"
   npm install
   npm run dev
   ```
3. Seed sample data:
   ```powershell
   npm run seed
   ```

### Frontend

1. Configure environment:
   - `frontend/.env` already contains:
     ```env
     NEXT_PUBLIC_API_URL=http://localhost:4000
     NEXT_PUBLIC_APP_NAME=Employee Shift Board
     ```
2. Install and run:
   ```powershell
   cd "frontend"
   npm install
   npm run dev
   ```
3. Open `http://localhost:3000`

## Accounts
- Admin: `hire-me@anshumat.org` / `HireMe@2025!`
- User: `employee@example.com` / `password123`

## Scripts
### Backend
- `npm run dev` — start API with ts-node
- `npm run seed` — seed admin, user, and employee

### Frontend
- `npm run dev` — start Next.js (Turbopack)

## API Documentation

Base URL: `http://localhost:4000`

Authentication: JWT (Bearer)
- Include header `Authorization: Bearer <token>` for protected routes.

### Auth
- POST `/auth/login`
   - Body:
      ```json
      { "email": "string", "password": "string" }
      ```
   - 200 Response:
      ```json
      { "token": "<jwt>", "user": { "_id": "...", "email": "...", "role": "ADMIN|USER", "name": "..." }}
      ```
   - Errors: 401 invalid credentials

### Employees (ADMIN only)
- GET `/employees`
   - Returns list of employees linked to users
   - Headers: `Authorization: Bearer <token>` (admin)
- POST `/employees`
   - Body:
      ```json
      { "name": "string", "employeeCode": "string", "department": "string", "userId": "<userId>" }
      ```
   - Links employee to an existing user

### Shifts
- GET `/shifts`
   - Query params (optional): `date=YYYY-MM-DD`
   - Returns all shifts, optionally filtered by date
- POST `/shifts`
   - Body:
      ```json
      { "employeeId": "<employeeObjectId>", "date": "YYYY-MM-DD", "startTime": "HH:mm", "endTime": "HH:mm" }
      ```
   - Requires `Authorization: Bearer <token>` (ADMIN to create)

Notes:
- All IDs are MongoDB ObjectIds unless noted.
- Time fields are strings; server validates ranges via validators.

## Development Notes
- If you see “Only plain objects can be passed to Client Components”, ensure providers are wrapped in `app/providers.tsx` (client) and imported in `app/layout.tsx`.
- If login fails with `ERR_CONNECTION_REFUSED`, start backend at `http://localhost:4000` or update `NEXT_PUBLIC_API_URL`.
- If builds complain about Tailwind `bg-linear-to-*`, you’re likely on Tailwind v3 — keep `bg-gradient-to-*`.

## Folder Structure
```
Employee Shift Board/
  Backend/
    src/            # Express app, controllers, models
    seed/           # Database seeding
  frontend/
    app/            # Next.js app routes
    components/     # UI components
    hooks/          # React hooks (auth)
    lib/            # Axios + QueryClient
```

## Known Issues
- On first page load, auth must hydrate from `localStorage`; protected routes wait for a ready flag to avoid redirect loops.
- If the backend port differs from `4000`, update `frontend/.env` `NEXT_PUBLIC_API_URL` and restart the frontend.
- Tailwind warnings about `bg-linear-to-*` appear if using Tailwind v3; keep `bg-gradient-to-*` classes.
- When seeding, TypeScript may complain if `employeeId` is set to `null`; omit the field or allow `undefined|null` in the User model.
- Ensure CORS allows `http://localhost:3000` in backend `app.ts` if requests are blocked.

## License
This project is for assignment/demo purposes.
