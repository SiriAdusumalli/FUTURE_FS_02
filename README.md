# Mini CRM (MERN)

A beginner-friendly Mini CRM where an admin can:
- Login
- Add leads
- View leads in a dashboard
- Update lead status (`new -> contacted -> converted`)
- Add notes per lead
- Search/filter leads and view simple stats

## Tech Stack

- Frontend: React (Vite), Axios, React Router
- Backend: Node.js, Express.js, MongoDB (Mongoose)

## Project Structure

```text
CRM/
  backend/
    src/
      config/
        db.js
      middleware/
        auth.js
        errorHandler.js
        notFound.js
      models/
        lead.model.js
      routes/
        auth.routes.js
        health.routes.js
        lead.routes.js
      app.js
      server.js
    .env.example
    package.json

  frontend/
    src/
      api/
        client.js
      components/
        ProtectedRoute.jsx
      context/
        AuthContext.jsx
      pages/
        DashboardPage.jsx
        LoginPage.jsx
      App.jsx
      main.jsx
      index.css
    .env.example
    package.json
```

## 1) Backend Setup

From `backend`:

```bash
npm install
```

Create `.env` from `.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mini_crm
CLIENT_ORIGIN=http://localhost:5173
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=password123
```

Run backend:

```bash
npm run dev
```

## 2) Frontend Setup

From `frontend`:

```bash
npm install
```

Create `.env` from `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Run frontend:

```bash
npm run dev
```

## Login Credentials

- Email: `admin@example.com`
- Password: `password123`

## API Endpoints

- `POST /api/auth/login` - login with admin credentials
- `POST /api/leads` - create lead
- `GET /api/leads` - list leads
- `PUT /api/leads/:id` - update lead status
- `POST /api/leads/:id/notes` - add a note

> All `/api/leads*` endpoints require `Authorization: Bearer dummy-admin-token`.

## Core Features Implemented

- Backend
  - Express server setup
  - MongoDB connection with Mongoose
  - Lead model with validation
  - Proper centralized error handling
- Frontend
  - Login page
  - Protected dashboard
  - Add lead form
  - Leads table with status update
  - Notes add/display
- Bonus
  - Search/filter leads
  - Dashboard stats (total, converted)
  - Created timestamp display

## Deployment Notes

- Frontend and backend env values are configurable with `.env` files.
- For deployment:
  - Set `VITE_API_BASE_URL` to your deployed backend URL + `/api`
  - Set `CLIENT_ORIGIN` in backend env to your deployed frontend URL
  - Use a managed MongoDB URI in `MONGODB_URI`

