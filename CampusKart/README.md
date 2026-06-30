# CampusKart

CampusKart is a MERN marketplace web application for students to buy, sell, and manage campus products.

## Tech Stack

- Frontend: React + Vite
- Styling: Tailwind CSS
- Backend: Node.js + Express
- Database: MongoDB Atlas
- Authentication: JWT + bcrypt
- State Management: React Context API

## Project Structure

```
campuskart/
├── frontend/
├── backend/
├── README.md
├── .env.example
```

## Setup

1. Open a terminal in the `CampusKart` folder.
2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

4. Copy `.env.example` to `.env` in `backend` and fill in the values.

## Environment Variables

Create `backend/.env` with:

```env
MONGO_URI=
JWT_SECRET=
PORT=5000
```

## Run

Open two terminals.

Terminal 1 (backend):

```bash
cd CampusKart/backend
npm run server
```

Terminal 2 (frontend):

```bash
cd CampusKart/frontend
npm run dev
```

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `GET /api/cart`
- `POST /api/cart`
- `PUT /api/cart/:id`
- `DELETE /api/cart/:id`
- `GET /api/orders`
- `POST /api/orders`
- `PUT /api/orders/:id/cancel`
- `GET /api/users`
- `GET /api/users/profile`
- `PUT /api/users/profile`

## Notes

- This app includes responsive UI design using Tailwind CSS.
- The checkout flow saves orders without real payment integration.
- Admin dashboard supports management of users, products, and orders.
