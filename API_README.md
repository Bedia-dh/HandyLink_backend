# HandyLink API Documentation

**Base URL:** `http://localhost:5000/api`

**Production URL:** `<your-production-url>/api`

---

## Table of Contents

1. [Authentication](#authentication)
2. [Users](#users)
3. [Jobs](#jobs)
4. [Messages](#messages)
5. [Dashboard](#dashboard)
6. [Error Handling](#error-handling)
7. [Status Codes](#status-codes)

---

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

### Register User

**Endpoint:** `POST /auth/register`

**Access:** Public

**Description:** Create a new user account (client or handyman)

**Request Body:**

```json
{
  "name": "string (required)",
  "email": "string (required, valid email)",
  "password": "string (required, min 6 characters)",
  "confirmed_password": "string (required, must match password)",
  "role": "string (required, enum: 'client' or 'handyman')",

  // Optional - Only for handyman role
  "skills": ["array of strings"],
  "bio": "string",
  "location": "string",
  "hourlyRate": "number"
}
```

**Example Request (Client):**

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "password": "password123",
  "confirmed_password": "password123",
  "role": "client"
}
```

**Example Request (Handyman):**

```json
{
  "name": "Mike Smith",
  "email": "mike@example.com",
  "password": "password123",
  "confirmed_password": "password123",
  "role": "handyman",
  "skills": ["plumbing", "electrical"],
  "bio": "Experienced handyman with 10+ years",
  "location": "New York, NY",
  "hourlyRate": 55
}
```

**Success Response (201 Created):**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "client"
  }
}
```

**Error Responses:**

- `400` - User already exists
- `400` - Passwords do not match
- `500` - Server error

---

### Login User

**Endpoint:** `POST /auth/login`

**Access:** Public

**Description:** Login and receive JWT token

**Request Body:**

```json
{
  "email": "string (required)",
  "password": "string (required)"
}
```

**Example Request:**

```json
{
  "email": "alice@example.com",
  "password": "password123"
}
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "client",
    // For handyman role, additional fields:
    "skills": ["plumbing", "electrical"],
    "bio": "Experienced handyman...",
    "location": "New York, NY",
    "hourlyRate": 55
  }
}
```

**Error Responses:**

- `400` - Please provide email and password
- `401` - Invalid credentials
- `500` - Server error

---

### Get Current User

**Endpoint:** `GET /auth/me`

**Access:** Protected (requires token)

**Description:** Get currently logged-in user's information

**Headers:**

```
Authorization: Bearer <token>
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "role": "client",
    "createdAt": "2025-12-17T10:00:00.000Z",
    "updatedAt": "2025-12-17T10:00:00.000Z"
  }
}
```

**Error Responses:**

- `401` - Not authorized
- `500` - Server error

---

## Users

### Get All Handymen

**Endpoint:** `GET /users/handymen`

**Access:** Public

**Description:** Get list of all handymen with optional filtering by skill

**Query Parameters:**

- `category` (optional): Filter by skill category (e.g., "plumbing", "electrical", "painting", "cleaning", "other")

**Example Requests:**

```
GET /users/handymen
GET /users/handymen?category=plumbing
GET /users/handymen?category=electrical
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Mike Smith",
      "email": "mike@example.com",
      "role": "handyman",
      "skills": ["plumbing", "electrical"],
      "bio": "Experienced handyman with 10+ years",
      "location": "New York, NY",
      "hourlyRate": 55,
      "createdAt": "2025-12-17T10:00:00.000Z",
      "updatedAt": "2025-12-17T10:00:00.000Z"
    }
  ]
}
```

**Error Responses:**

- `500` - Server error

---

### Get User Profile

**Endpoint:** `GET /users/:id`

**Access:** Public

**Description:** Get specific user profile by ID

**URL Parameters:**

- `id`: User ID

**Example Request:**

```
GET /users/507f1f77bcf86cd799439012
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Mike Smith",
    "email": "mike@example.com",
    "role": "handyman",
    "skills": ["plumbing", "electrical"],
    "bio": "Experienced handyman",
    "location": "New York, NY",
    "hourlyRate": 55,
    "createdAt": "2025-12-17T10:00:00.000Z",
    "updatedAt": "2025-12-17T10:00:00.000Z"
  }
}
```

**Error Responses:**

- `404` - User not found
- `500` - Server error

---

### Update User Profile

**Endpoint:** `PUT /users/update`

**Access:** Protected (requires token)

**Description:** Update current user's profile

**Headers:**

```
Authorization: Bearer <token>
```

**Request Body:**

```json
{
  "name": "string (optional)",
  "email": "string (optional)",

  // Handyman only:
  "skills": ["array of strings (optional)"],
  "bio": "string (optional)",
  "location": "string (optional)",
  "hourlyRate": "number (optional)"
}
```

**Example Request (Client):**

```json
{
  "name": "Alice Johnson Updated",
  "email": "alice.new@example.com"
}
```

**Example Request (Handyman):**

```json
{
  "name": "Mike Smith",
  "skills": ["plumbing", "electrical", "painting"],
  "bio": "Updated bio with more experience",
  "location": "Brooklyn, NY",
  "hourlyRate": 60
}
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Mike Smith",
    "email": "mike@example.com",
    "role": "handyman",
    "skills": ["plumbing", "electrical", "painting"],
    "bio": "Updated bio with more experience",
    "location": "Brooklyn, NY",
    "hourlyRate": 60,
    "createdAt": "2025-12-17T10:00:00.000Z",
    "updatedAt": "2025-12-17T12:00:00.000Z"
  }
}
```

**Error Responses:**

- `401` - Not authorized
- `500` - Server error

---

## Jobs

### Create Job

**Endpoint:** `POST /jobs`

**Access:** Protected (Client only)

**Description:** Create a new job request

**Headers:**

```
Authorization: Bearer <client_token>
```

**Request Body:**

```json
{
  "title": "string (required)",
  "description": "string (required)",
  "category": "string (required, enum: 'plumbing', 'electrical', 'painting', 'cleaning', 'other')",
  "location": "string (required)",
  "budget": "number (optional)"
}
```

**Example Request:**

```json
{
  "title": "Fix Leaking Kitchen Faucet",
  "description": "My kitchen faucet has been leaking for a week. Need someone to fix or replace it.",
  "category": "plumbing",
  "location": "123 Main St, New York, NY 10001",
  "budget": 150
}
```

**Success Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "client": "507f1f77bcf86cd799439011",
    "title": "Fix Leaking Kitchen Faucet",
    "description": "My kitchen faucet has been leaking...",
    "category": "plumbing",
    "location": "123 Main St, New York, NY 10001",
    "budget": 150,
    "status": "open",
    "handyman": null,
    "createdAt": "2025-12-17T10:30:00.000Z",
    "updatedAt": "2025-12-17T10:30:00.000Z"
  }
}
```

**Error Responses:**

- `401` - Not authorized
- `403` - User role handyman is not authorized
- `500` - Server error

---

### Get All Jobs

**Endpoint:** `GET /jobs`

**Access:** Public

**Description:** Get list of jobs with optional filtering

**Query Parameters:**

- `status` (optional): Filter by status ("open", "accepted", "completed"). Default: "open"
- `category` (optional): Filter by category ("plumbing", "electrical", "painting", "cleaning", "other")
- `client` (optional): Filter by client ID

**Example Requests:**

```
GET /jobs
GET /jobs?status=open
GET /jobs?category=plumbing
GET /jobs?category=electrical&status=open
GET /jobs?client=507f1f77bcf86cd799439011
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "client": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Alice Johnson",
        "email": "alice@example.com"
      },
      "title": "Fix Leaking Kitchen Faucet",
      "description": "My kitchen faucet has been leaking...",
      "category": "plumbing",
      "location": "123 Main St, New York, NY 10001",
      "budget": 150,
      "status": "open",
      "handyman": null,
      "createdAt": "2025-12-17T10:30:00.000Z",
      "updatedAt": "2025-12-17T10:30:00.000Z"
    }
  ]
}
```

**Error Responses:**

- `500` - Server error

---

### Get Single Job

**Endpoint:** `GET /jobs/:id`

**Access:** Public

**Description:** Get detailed information about a specific job

**URL Parameters:**

- `id`: Job ID

**Example Request:**

```
GET /jobs/507f1f77bcf86cd799439013
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "client": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Alice Johnson",
      "email": "alice@example.com"
    },
    "title": "Fix Leaking Kitchen Faucet",
    "description": "My kitchen faucet has been leaking...",
    "category": "plumbing",
    "location": "123 Main St, New York, NY 10001",
    "budget": 150,
    "status": "open",
    "handyman": null,
    "createdAt": "2025-12-17T10:30:00.000Z",
    "updatedAt": "2025-12-17T10:30:00.000Z"
  }
}
```

**Error Responses:**

- `404` - Job not found
- `500` - Server error

---

### Get My Jobs (Client's Jobs)

**Endpoint:** `GET /jobs/my/jobs`

**Access:** Protected (Client only)

**Description:** Get all jobs posted by the authenticated client

**Headers:**

```
Authorization: Bearer <client_token>
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "client": "507f1f77bcf86cd799439011",
      "title": "Fix Leaking Kitchen Faucet",
      "description": "My kitchen faucet has been leaking...",
      "category": "plumbing",
      "location": "123 Main St, New York, NY 10001",
      "budget": 150,
      "status": "accepted",
      "handyman": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Mike Smith",
        "email": "mike@example.com",
        "skills": ["plumbing", "electrical"]
      },
      "createdAt": "2025-12-17T10:30:00.000Z",
      "updatedAt": "2025-12-17T11:00:00.000Z"
    }
  ]
}
```

**Error Responses:**

- `401` - Not authorized
- `403` - User role handyman is not authorized
- `500` - Server error

---

### Update Job Status

**Endpoint:** `PUT /jobs/:id/status`

**Access:** Protected (Client only - must be job owner)

**Description:** Update job status (accept handyman or mark as completed)

**Headers:**

```
Authorization: Bearer <client_token>
```

**URL Parameters:**

- `id`: Job ID

**Request Body:**

```json
{
  "status": "string (required, enum: 'accepted' or 'completed')",
  "handyman": "string (required when status is 'accepted', handyman user ID)"
}
```

**Example Request (Accept Job):**

```json
{
  "status": "accepted",
  "handyman": "507f1f77bcf86cd799439012"
}
```

**Example Request (Complete Job):**

```json
{
  "status": "completed"
}
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "client": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Alice Johnson",
      "email": "alice@example.com"
    },
    "title": "Fix Leaking Kitchen Faucet",
    "description": "My kitchen faucet has been leaking...",
    "category": "plumbing",
    "location": "123 Main St, New York, NY 10001",
    "budget": 150,
    "status": "accepted",
    "handyman": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Mike Smith",
      "email": "mike@example.com",
      "skills": ["plumbing", "electrical"]
    },
    "createdAt": "2025-12-17T10:30:00.000Z",
    "updatedAt": "2025-12-17T11:00:00.000Z"
  }
}
```

**Error Responses:**

- `400` - Please specify a handyman to accept the job
- `401` - Not authorized to update this job
- `403` - User role handyman is not authorized
- `404` - Job not found
- `500` - Server error

---

## Messages

### Send Message

**Endpoint:** `POST /messages`

**Access:** Protected (requires token)

**Description:** Send a message about a specific job

**Headers:**

```
Authorization: Bearer <token>
```

**Request Body:**

```json
{
  "receiver": "string (required, user ID)",
  "job": "string (required, job ID)",
  "text": "string (required)"
}
```

**Example Request:**

```json
{
  "receiver": "507f1f77bcf86cd799439011",
  "job": "507f1f77bcf86cd799439013",
  "text": "Hi! I'm interested in your plumbing job. I have 10+ years of experience."
}
```

**Success Response (201 Created):**

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439014",
    "sender": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "Mike Smith",
      "email": "mike@example.com",
      "role": "handyman"
    },
    "receiver": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "role": "client"
    },
    "job": {
      "_id": "507f1f77bcf86cd799439013",
      "title": "Fix Leaking Kitchen Faucet"
    },
    "text": "Hi! I'm interested in your plumbing job...",
    "createdAt": "2025-12-17T10:45:00.000Z",
    "updatedAt": "2025-12-17T10:45:00.000Z"
  }
}
```

**Error Responses:**

- `400` - Please provide receiver, job, and message text
- `401` - Not authorized
- `500` - Server error

---

### Get Inbox

**Endpoint:** `GET /messages/inbox`

**Access:** Protected (requires token)

**Description:** Get all messages (sent and received) for the authenticated user

**Headers:**

```
Authorization: Bearer <token>
```

**Query Parameters:**

- `job` (optional): Filter by specific job ID

**Example Requests:**

```
GET /messages/inbox
GET /messages/inbox?job=507f1f77bcf86cd799439013
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "sender": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Mike Smith",
        "email": "mike@example.com",
        "role": "handyman"
      },
      "receiver": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Alice Johnson",
        "email": "alice@example.com",
        "role": "client"
      },
      "job": {
        "_id": "507f1f77bcf86cd799439013",
        "title": "Fix Leaking Kitchen Faucet"
      },
      "text": "Hi! I'm interested in your plumbing job...",
      "createdAt": "2025-12-17T10:45:00.000Z",
      "updatedAt": "2025-12-17T10:45:00.000Z"
    }
  ]
}
```

**Error Responses:**

- `401` - Not authorized
- `500` - Server error

---

### Get Job Messages

**Endpoint:** `GET /messages/job/:jobId`

**Access:** Protected (requires token)

**Description:** Get all messages for a specific job (conversation thread)

**Headers:**

```
Authorization: Bearer <token>
```

**URL Parameters:**

- `jobId`: Job ID

**Example Request:**

```
GET /messages/job/507f1f77bcf86cd799439013
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "sender": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Mike Smith",
        "email": "mike@example.com",
        "role": "handyman"
      },
      "receiver": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Alice Johnson",
        "email": "alice@example.com",
        "role": "client"
      },
      "text": "Hi! I'm interested in your plumbing job...",
      "createdAt": "2025-12-17T10:45:00.000Z",
      "updatedAt": "2025-12-17T10:45:00.000Z"
    },
    {
      "_id": "507f1f77bcf86cd799439015",
      "sender": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Alice Johnson",
        "email": "alice@example.com",
        "role": "client"
      },
      "receiver": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "Mike Smith",
        "email": "mike@example.com",
        "role": "handyman"
      },
      "text": "Great! Could you provide references?",
      "createdAt": "2025-12-17T10:50:00.000Z",
      "updatedAt": "2025-12-17T10:50:00.000Z"
    }
  ]
}
```

**Error Responses:**

- `401` - Not authorized
- `500` - Server error

---

## Dashboard

### Get Dashboard (Universal)

**Endpoint:** `GET /dashboard`

**Access:** Protected (requires token)

**Description:** Automatically returns the appropriate dashboard based on user role. This is the recommended endpoint for frontend - it detects whether you're a client or handyman and returns the relevant data.

**Headers:**

```
Authorization: Bearer <your_jwt_token>
```

**Success Response (200 OK) - Client Dashboard:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "role": "client"
    },
    "statistics": {
      "totalJobs": 5,
      "activeJobs": 2,
      "completedJobs": 1,
      "totalSpent": 650,
      "pendingBids": 2,
      "unreadMessages": 3
    },
    "recentJobs": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "title": "Fix Leaking Kitchen Faucet",
        "description": "My kitchen faucet has been leaking...",
        "category": "plumbing",
        "location": "123 Main St, New York, NY",
        "budget": 150,
        "status": "accepted",
        "handyman": {
          "_id": "507f1f77bcf86cd799439012",
          "name": "Mike Smith",
          "email": "mike@example.com",
          "skills": ["plumbing", "electrical"],
          "hourlyRate": 55
        },
        "createdAt": "2025-12-17T10:30:00.000Z",
        "updatedAt": "2025-12-17T11:00:00.000Z"
      }
    ],
    "recentMessages": [
      {
        "_id": "507f1f77bcf86cd799439014",
        "sender": {
          "_id": "507f1f77bcf86cd799439012",
          "name": "Mike Smith",
          "role": "handyman"
        },
        "receiver": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "Alice Johnson",
          "role": "client"
        },
        "job": {
          "_id": "507f1f77bcf86cd799439013",
          "title": "Fix Leaking Kitchen Faucet"
        },
        "text": "I can start tomorrow morning",
        "createdAt": "2025-12-17T10:45:00.000Z"
      }
    ],
    "activeJobsWithMessages": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "title": "Fix Leaking Kitchen Faucet",
        "status": "accepted",
        "category": "plumbing",
        "messageCount": 5
      }
    ]
  }
}
```

**Success Response (200 OK) - Handyman Dashboard:**

```json
{
  "success": true,
  "data": {
    "user": {
      "id": "507f1f77bcf86cd799439012",
      "name": "Mike Smith",
      "email": "mike@example.com",
      "role": "handyman",
      "skills": ["plumbing", "electrical"],
      "hourlyRate": 55
    },
    "statistics": {
      "totalJobs": 17,
      "activeBids": 2,
      "jobsWon": 15,
      "totalEarnings": 3500,
      "unreadMessages": 2
    },
    "availableJobs": [
      {
        "_id": "507f1f77bcf86cd799439013",
        "client": {
          "_id": "507f1f77bcf86cd799439011",
          "name": "Alice Johnson",
          "email": "alice@example.com"
        },
        "title": "Fix Leaking Kitchen Faucet",
        "description": "My kitchen faucet has been leaking...",
        "category": "plumbing",
        "location": "123 Main St, New York, NY",
        "budget": 150,
        "status": "open",
        "createdAt": "2025-12-17T10:30:00.000Z"
      }
    ],
    "currentBids": [
      {
        "_id": "507f1f77bcf86cd799439015",
        "client": {
          "_id": "507f1f77bcf86cd799439016",
          "name": "Bob Williams",
          "email": "bob@example.com"
        },
        "title": "Install Ceiling Fan",
        "description": "Need ceiling fan installed",
        "category": "electrical",
        "location": "456 Oak Ave, Brooklyn, NY",
        "budget": 200,
        "status": "accepted",
        "createdAt": "2025-12-16T14:00:00.000Z"
      }
    ],
    "completedJobs": [
      {
        "_id": "507f1f77bcf86cd799439017",
        "client": {
          "_id": "507f1f77bcf86cd799439018",
          "name": "Sarah Miller",
          "email": "sarah@example.com"
        },
        "title": "Paint Living Room",
        "category": "painting",
        "status": "completed",
        "createdAt": "2025-12-15T09:00:00.000Z"
      }
    ],
    "recentMessages": [
      {
        "_id": "507f1f77bcf86cd799439019",
        "sender": {
          "_id": "507f1f77bcf86cd799439016",
          "name": "Bob Williams",
          "role": "client"
        },
        "receiver": {
          "_id": "507f1f77bcf86cd799439012",
          "name": "Mike Smith",
          "role": "handyman"
        },
        "job": {
          "_id": "507f1f77bcf86cd799439015",
          "title": "Install Ceiling Fan"
        },
        "text": "When can you start?",
        "createdAt": "2025-12-17T11:20:00.000Z"
      }
    ],
    "jobsByCategory": [
      {
        "_id": "plumbing",
        "count": 5
      },
      {
        "_id": "electrical",
        "count": 3
      }
    ]
  }
}
```

**Error Responses:**

- `401` - Not authorized
- `500` - Server error

---

### Get Client Dashboard

**Endpoint:** `GET /dashboard/client`

**Access:** Protected (Client only)

**Description:** Get detailed client dashboard with all jobs, statistics, and messages

**Headers:**

```
Authorization: Bearer <client_jwt_token>
```

**Response:** Same as client response above

**What it includes:**

- Job statistics (total jobs, active jobs, total spent(money), completed)
- pending bids
- Last 5 posted jobs with handyman details

**Error Responses:**

- `401` - Not authorized
- `403` - User role handyman is not authorized
- `500` - Server error

---

### Get Handyman Dashboard

**Endpoint:** `GET /dashboard/handyman`

**Access:** Protected (Handyman only)

**Description:** Get detailed handyman dashboard with available jobs, active work, and statistics

**Headers:**

```
Authorization: Bearer <handyman_jwt_token>
```

**Response:** Same as handyman response above

**What it includes:**

- Statistics (total jobs, active bids, jobs won , total earnings )
- Available jobs matching handyman's skills (up to 10)
- current bids with different status()

**Error Responses:**

- `401` - Not authorized
- `403` - User role client is not authorized
- `500` - Server error

---

### Dashboard Usage Recommendations

**For Frontend Developers:**

1. **Use the universal endpoint** (`GET /dashboard`) - it's simpler and returns the right data automatically
2. **Single API call** - All dashboard data comes in one request (no need for multiple calls)
3. **Caching** - Consider caching dashboard data for 30-60 seconds to reduce server load
4. **Loading states** - Dashboard aggregates multiple queries, show proper loading UI
5. **Refresh mechanism** - Add pull-to-refresh or refresh button for updated data

**Example Frontend Usage:**

```javascript
// Fetch dashboard data
const fetchDashboard = async () => {
  const token = localStorage.getItem("token");
  const response = await fetch("http://localhost:5000/api/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = await response.json();
  return data.data; // Contains user, statistics, jobs, messages, etc.
};
```

**Client Dashboard Features:**

- View all job statistics at a glance
- Quick access to recent jobs with status
- See which jobs have new messages
- Monitor job progress (open → accepted → completed)

**Handyman Dashboard Features:**

- Find new job opportunities matching skills
- Track active jobs and potential earnings
- View completed job history
- Market insights (jobs available by category)
- Quick message access

---

## Error Handling

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message description"
}
```

---

## Status Codes

| Code | Description                             |
| ---- | --------------------------------------- |
| 200  | OK - Request successful                 |
| 201  | Created - Resource created successfully |
| 400  | Bad Request - Invalid input data        |
| 401  | Unauthorized - Missing or invalid token |
| 403  | Forbidden - Insufficient permissions    |
| 404  | Not Found - Resource doesn't exist      |
| 500  | Server Error - Internal server error    |

---

## Frontend Integration Notes

### 1. **Authentication Flow**

```javascript
// Register
const response = await fetch("http://localhost:5000/api/auth/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name,
    email,
    password,
    confirmed_password,
    role,
  }),
});
const data = await response.json();
// Store token: localStorage.setItem('token', data.token);

// Login
const response = await fetch("http://localhost:5000/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});
const data = await response.json();
// Store token: localStorage.setItem('token', data.token);
```

### 2. **Protected Requests**

```javascript
const token = localStorage.getItem("token");
const response = await fetch("http://localhost:5000/api/jobs", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify({ title, description, category, location, budget }),
});
```

### 3. **CORS Configuration**

The backend is configured with CORS enabled. You can make requests from any origin during development.

### 4. **Environment Variables**

Create a `.env` file in your frontend project:

```
REACT_APP_API_URL=http://localhost:5000/api
# or for production
REACT_APP_API_URL=https://your-production-url.com/api
```

### 5. **Error Handling Example**

```javascript
try {
  const response = await fetch(url, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Something went wrong");
  }

  return data;
} catch (error) {
  console.error("API Error:", error.message);
  // Show error to user
}
```

### 6. **Data Validation**

- Email must be valid format
- Password minimum 6 characters
- Password and confirmed_password must match
- Role must be either "client" or "handyman"
- Job category must be one of: plumbing, electrical, painting, cleaning, other
- Job status is one of: open, accepted, completed

### 7. **Recommended Features for Frontend**

- Store JWT token in localStorage/sessionStorage
- Implement token expiration handling
- Add loading states for async operations
- Implement error boundaries
- Add form validation before API calls
- Use React Context/Redux for global state (user, auth)
- Implement protected routes based on user role
- Add pagination for job listings
- Real-time message notifications (optional enhancement)

---

## Contact

For questions or issues, please contact the backend development team.

**Last Updated:** December 17, 2025
