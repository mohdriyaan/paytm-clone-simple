# PayTM Clone

A simplified peer-to-peer payments app — sign up, browse other users, and send money instantly with atomic, transaction-safe balance transfers.

Built as a learning project covering full-stack fundamentals: JWT auth, MongoDB transactions, and a custom design system on top of Tailwind CSS v4.

## Features

- Email/password signup and signin with hashed passwords (bcrypt)
- JWT-based authentication on protected routes
- Live account balance, generated randomly on signup
- Search and browse other users by name
- Send money to any other user, with balance and account-existence checks
- Atomic transfers using MongoDB sessions/transactions — a transfer either fully completes or fully rolls back, so money can never be deducted from one account without appearing in the other
- Logout and route protection (unauthenticated users are redirected to sign in)

## Tech stack

**Backend**
- Node.js + Express
- MongoDB + Mongoose
- JWT (`jsonwebtoken`) for auth
- `bcryptjs` for password hashing
- `zod` for request validation

**Frontend**
- React + Vite
- React Router
- Tailwind CSS v4
- Axios

## Project structure

```
paytm-clone-simple/
├── backend/
│   ├── db.js              # Mongoose connection + User/Account schemas
│   ├── index.js            # Express app entry point
│   ├── middleware.js        # JWT auth middleware
│   ├── validation.js       # zod schemas for signup/update
│   ├── config.js           # JWT_SECRET, MONGO_PASSWORD (gitignored, not in repo)
│   └── routes/
│       ├── index.js         # mounts /user and /account routers
│       ├── user.js          # signup, signin, update, search, me
│       └── account.js       # balance, transfer
└── frontend/
    └── src/
        ├── config.js         # API base URL
        ├── App.jsx            # routes
        ├── pages/            # Signup, Signin, Dashboard, SendMoney
        └── components/       # Appbar, Balance, Users, Button, InputBox, etc.
```

## Getting started

### Prerequisites
- Node.js (v18+ recommended)
- A MongoDB connection string (e.g. a free MongoDB Atlas cluster)

### 1. Clone and install

```bash
git clone https://github.com/mohdriyaan/paytm-clone-simple.git
cd paytm-clone-simple
```

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd ../frontend
npm install
```

### 2. Configure the backend

Create `backend/config.js` (this file is gitignored and never committed):

```js
module.exports = {
  JWT_SECRET: "replace-with-a-long-random-string",
  MONGO_PASSWORD: "your-mongodb-atlas-password"
}
```

The Mongo connection string is built in `db.js` as:
`mongodb+srv://admin:${MONGO_PASSWORD}@cluster0.e2yxeao.mongodb.net/paytm`

Update the cluster URL there if you're pointing at your own MongoDB cluster instead.

### 3. Configure the frontend

The API base URL is set in `frontend/src/config.js`:

```js
export const BASE_URL = "http://localhost:3000/api/v1"
```

Change this if your backend runs on a different host/port.

### 4. Run it

**Backend** (from `backend/`):
```bash
node index.js
```
Runs on `http://localhost:3000`.

**Frontend** (from `frontend/`):
```bash
npm run dev
```
Runs on `http://localhost:5173` by default.

## API reference

All routes are prefixed with `/api/v1`.

| Method | Route | Auth required | Description |
|---|---|---|---|
| POST | `/user/signup` | No | Create an account, returns a JWT |
| POST | `/user/signin` | No | Sign in with email/password, returns a JWT |
| PUT | `/user` | Yes | Update first name, last name, and/or password |
| GET | `/user/me` | Yes | Get the current logged-in user's profile |
| GET | `/user/bulk?filter=` | Yes | Search users by first/last name (case-insensitive) |
| GET | `/account/balance` | Yes | Get the current user's balance |
| POST | `/account/transfer` | Yes | Transfer money to another user, `{ to, amount }` |

Authenticated routes expect a header: `Authorization: Bearer <token>`

## Security notes

- Passwords are hashed with bcrypt before being stored — never stored or compared in plaintext.
- Transfers run inside a MongoDB transaction, so a failure partway through (e.g. the recipient account doesn't exist) rolls back cleanly instead of leaving balances inconsistent.
- `backend/config.js` holds secrets and is excluded from git via `.gitignore` — never commit real credentials.

## Known limitations / not yet implemented

- No transaction history — transfers aren't logged anywhere after they complete
- No password reset flow
- No email verification on signup
- No pagination on the user search list

## License

For learning/personal use.