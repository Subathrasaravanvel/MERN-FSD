# MERN User Management REST API

## Project Overview
A RESTful User Management API built using Node.js, Express.js, MongoDB, and Mongoose.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- dotenv

## Project Structure
- `config/` – Database connection
- `controller/` – Request handling
- `middleware/` – Error handling
- `model/` – User schema
- `routes/` – API routes
- `service/` – Business logic
- `index.js` – Application entry point

## Installation
1. Install dependencies:
   `npm install`
2. Configure your `.env` file with `PORT` and `MONGO_URI`.
3. Start the development server:
   `npm run dev`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/api/users` | Create a user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get a user |
| PATCH | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

## Security
- Passwords are hashed using bcryptjs.
- Passwords are excluded from API responses.
- Email addresses must be unique.
- User input is validated.
