# HandyLink Backend API

HandyLink is a platform connecting clients with handymen for various services.

## Features

- JWT Authentication
- User roles (Client & Handyman)
- Job posting and management
- Handyman profiles
- Basic messaging system

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd Projet_tp
```

2. Install dependencies

```bash
npm install
```

3. Create `.env` file in root directory

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/handylink
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
```

4. Start the server

```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users

- `GET /api/users/handymen` - Get all handymen (with optional category filter)
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/update` - Update profile (protected)

### Jobs

- `POST /api/jobs` - Create job (client only, protected)
- `GET /api/jobs` - Get all jobs (default: open jobs)
- `GET /api/jobs/my/jobs` - Get client's jobs (client only, protected)
- `GET /api/jobs/:id` - Get single job
- `PUT /api/jobs/:id/status` - Update job status (client only, protected)

### Messages

- `POST /api/messages` - Send message (protected)
- `GET /api/messages/inbox` - Get user's messages (protected)
- `GET /api/messages/job/:jobId` - Get messages for specific job (protected)

## Project Structure

```
Projet_tp/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── userController.js     # User management logic
│   ├── jobController.js      # Job management logic
│   └── messageController.js  # Messaging logic
├── middleware/
│   └── auth.js               # JWT authentication & authorization
├── models/
│   ├── User.js               # User schema
│   ├── Job.js                # Job schema
│   └── Message.js            # Message schema
├── routes/
│   ├── auth.js               # Auth routes
│   ├── users.js              # User routes
│   ├── jobs.js               # Job routes
│   └── messages.js           # Message routes
├── .env.example              # Example environment variables
├── .gitignore
├── package.json
├── server.js                 # Entry point
└── README.md
```

## Usage Examples

### Register a Client

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "client"
}
```

### Register a Handyman

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "Mike Smith",
  "email": "mike@example.com",
  "password": "password123",
  "role": "handyman",
  "skills": ["plumbing", "electrical"],
  "bio": "Experienced handyman with 10 years of experience",
  "location": "New York",
  "hourlyRate": 50
}
```

### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Create a Job (requires authentication)

```bash
POST /api/jobs
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "Fix leaking faucet",
  "description": "Kitchen faucet is leaking and needs repair",
  "category": "plumbing",
  "location": "123 Main St, New York",
  "budget": 150
}
```

### Send a Message (requires authentication)

```bash
POST /api/messages
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "receiver": "<user_id>",
  "job": "<job_id>",
  "text": "I'm interested in this job. I have 10 years of experience in plumbing."
}
```

## Database Schemas

### User

- name, email, password (hashed)
- role: client | handyman
- Handyman fields: skills[], bio, location, hourlyRate

### Job

- client (ref to User)
- title, description, category, location, budget
- status: open | accepted | completed
- handyman (ref to User, nullable)

### Message

- sender (ref to User)
- receiver (ref to User)
- job (ref to Job)
- text

## Security

- Passwords are hashed using bcryptjs
- Protected routes require JWT token in Authorization header: `Bearer <token>`
- Role-based access control for certain endpoints

## Development

To run in development mode with auto-reload:

```bash
npm run dev
```

## License

ISC
