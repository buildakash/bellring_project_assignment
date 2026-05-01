# Backend API

This is the backend server for the Bellring project, built with Express.js and Mongoose.

## Tech Stack
- **Node.js** & **Express.js**
- **MongoDB** with **Mongoose**
- **Bcryptjs** for password hashing
- **CORS** for cross-origin resource sharing
- **Dotenv** for environment variable management

## Installation

1. Navigate to the directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

Create a `.env` file in the `backend` directory and add the following:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Available Scripts

- `npm run dev`: Starts the server with `nodemon` for automatic restarts during development.
- `npm start`: Starts the server with standard `node`.
