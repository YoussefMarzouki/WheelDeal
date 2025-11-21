# Car Marketplace Backend

This backend is built with Node.js, Express.js, and MongoDB (Mongoose). It exposes RESTful API endpoints for managing users, cars, announcements, resources, and reclamations.

## Features

- User registration, login with JWT authentication
- Role-based authorization
- CRUD operations for cars, announcements, resources, and reclamations
- File upload support with Multer
- Input validation using express-validator
- Rate limiting to prevent brute force attacks
- API documentation with Swagger
- Secure headers with Helmet
- Request logging with Morgan
- Centralized error handling
- Soft delete ("archive") functionality for cars and announcements


The API will be available at `http://localhost:5000`.

Swagger API docs are available at `/api-docs`.

## Folder Structure:

- `/config` - Database connection
- `/controllers` - Request handlers
- `/middleware` - Custom middlewares (auth, validation,error handling)
- `/models` - Mongoose schemas
- `/routes` - Express route definitions
- `/uploads` - Uploaded files storage
- `server.js` - Main app entry point

## Notes

Ensure MongoDB is running and your `.env` file contains correct connection and keys for JWT security.

Feel free to extend with additional features like caching, WebSockets, or email notifications.


## Setup

1. Clone the repo

2. Install dependencies:

