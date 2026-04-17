# Mehta's Book Store (Full Stack)

Premium full-stack bookstore web app with modern animations, JWT auth, JSON-file persistence, and Excel export on registration.

## Tech Stack

- Frontend: React + Vite, Tailwind CSS, Framer Motion, React Router DOM, Axios
- Backend: Node.js, Express.js
- Storage: File-based JSON (`fs`)
- Security/Auth: JWT + bcrypt password hashing
- Export: `xlsx` package (`users.xlsx` auto-updates for each new registration)

## Project Structure

```text
mehta's book store/
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   └── pages/
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── data/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env.example
│   └── package.json
└── README.md
```

## Features Included

- Initial animated loading screen (0 to 100 progress)
- Split-screen premium login/register pages
- JWT-based auth with secure password hashing
- Persistent JSON storage for users, books, carts, and orders
- Auto Excel export (`backend/data/users.xlsx`) on each new registration
- Homepage with hero, search, featured, categories, trending, testimonials, footer
- Product cards with image/title/author/price/rating/add/view
- Animated cart drawer with qty controls and totals
- Existing user cart restoration after login
- Profile dashboard with orders + saved cart status
- Checkout flow + invoice page
- Toast notifications
- Search suggestions
- Theme toggle (dark/light)
- Fully responsive layout

## Backend Setup (JSON Storage)

1. No database server is required.
2. In `backend/.env`, set:
   - `JWT_SECRET=your_long_random_secret`
   - `FRONTEND_URL=http://localhost:5173`
   - `PORT=5000`
3. The backend auto-manages:
   - `backend/data/users.json`
   - `backend/data/books.json`
   - `backend/data/orders.json`
   - `backend/data/carts.json`

## Installation

Open 2 terminals.

### Terminal 1 (Backend)

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

### Terminal 2 (Frontend)

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`  
Backend runs at `http://localhost:5000`

## API Routes (Backend)

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/books`
- `GET /api/cart`
- `PUT /api/cart`
- `POST /api/cart/add`
- `PATCH /api/cart/item/:bookId`
- `DELETE /api/cart/item/:bookId`
- `DELETE /api/cart`
- `GET /api/orders`
- `POST /api/orders`

## Notes

- `users.xlsx` is generated automatically inside `backend/data/`.
- Real book cover links are included for the requested 12 books.
- If any cover URL fails, frontend tries Google Books fallback to avoid broken images.
