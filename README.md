# JWT Authentication & Authorization System

A complete Node.js authentication system with JWT tokens, role-based access control, and secure password handling.

## Features

- **User Registration & Login** with email/password
- **JWT Token Authentication** with configurable expiration
- **Password Hashing** using bcrypt with salt rounds
- **Role-Based Access Control** (user, admin, owner)
- **Protected Routes** with middleware authentication
- **Input Validation** using express-validator
- **User Management** endpoints for admins/owners
- **MongoDB Integration** with Mongoose ODM

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables in `.env`:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/jwt_auth_db
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

3. Start MongoDB service on your system

4. Run the application:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication Routes (`/api/auth`)

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "user"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Get Profile (Protected)
```http
GET /api/auth/profile
Authorization: Bearer <jwt_token>
```

#### Update Profile (Protected)
```http
PUT /api/auth/profile
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "username": "newusername",
  "email": "newemail@example.com"
}
```

### User Management Routes (`/api/users`)

All user management routes require authentication and appropriate permissions.

#### Get All Users (Admin/Owner only)
```http
GET /api/users?page=1&limit=10
Authorization: Bearer <jwt_token>
```

#### Get User by ID (Admin/Owner only)
```http
GET /api/users/:id
Authorization: Bearer <jwt_token>
```

#### Update User Role (Owner only)
```http
PUT /api/users/:id/role
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "role": "admin"
}
```

#### Deactivate User (Admin/Owner only)
```http
PATCH /api/users/:id/deactivate
Authorization: Bearer <jwt_token>
```

#### Activate User (Admin/Owner only)
```http
PATCH /api/users/:id/activate
Authorization: Bearer <jwt_token>
```

#### Delete User (Owner only)
```http
DELETE /api/users/:id
Authorization: Bearer <jwt_token>
```

## Role Hierarchy

- **User**: Basic access, can view own profile
- **Admin**: Can manage users (view, activate/deactivate)
- **Owner**: Full access, can change roles and delete users

## Security Features

- Passwords hashed with bcrypt (12 salt rounds)
- JWT tokens with configurable expiration
- Input validation and sanitization
- Role-based route protection
- Active user status checking
- Prevention of self-role modification/deletion

## Project Structure

```
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── authController.js    # Authentication logic
│   └── userController.js    # User management logic
├── middleware/
│   ├── auth.js             # JWT & authorization middleware
│   └── validation.js       # Input validation rules
├── models/
│   └── User.js             # User schema & methods
├── routes/
│   ├── auth.js             # Authentication routes
│   └── users.js            # User management routes
├── utils/
│   └── jwt.js              # JWT utility functions
├── .env                    # Environment variables
├── package.json
└── server.js               # Application entry point
```

## Testing the API

You can test the API using tools like Postman, curl, or any HTTP client:

1. Register a new user
2. Login to get JWT token
3. Use the token in Authorization header for protected routes
4. Test different role permissions

Example curl commands:

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@example.com","password":"Admin123","role":"admin"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin123"}'

# Get profile (replace TOKEN with actual JWT)
curl -X GET http://localhost:3000/api/auth/profile \
  -H "Authorization: Bearer TOKEN"
```