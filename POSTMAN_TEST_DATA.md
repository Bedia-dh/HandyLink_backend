# Postman Test Data for HandyLink API

Base URL: `http://localhost:5000`

## 1. Authentication Endpoints

### Register Client

**POST** `/api/auth/register`

```json
{
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "password": "password123",
  "role": "client"
}
```

```json
{
  "name": "Bob Williams",
  "email": "bob@example.com",
  "password": "password123",
  "role": "client"
}
```

### Register Handymen

**POST** `/api/auth/register`

```json
{
  "name": "Mike Smith",
  "email": "mike@example.com",
  "password": "password123",
  "role": "handyman",
  "skills": ["plumbing", "electrical"],
  "bio": "Experienced handyman with 10+ years in plumbing and electrical work",
  "location": "New York, NY",
  "hourlyRate": 55
}
```

```json
{
  "name": "Sarah Martinez",
  "email": "sarah@example.com",
  "password": "password123",
  "role": "handyman",
  "skills": ["painting", "cleaning"],
  "bio": "Professional painter and cleaner. Quality work guaranteed!",
  "location": "Los Angeles, CA",
  "hourlyRate": 45
}
```

```json
{
  "name": "David Chen",
  "email": "david@example.com",
  "password": "password123",
  "role": "handyman",
  "skills": ["electrical", "plumbing", "other"],
  "bio": "Licensed electrician and plumber. 15 years of experience.",
  "location": "Chicago, IL",
  "hourlyRate": 65
}
```

```json
{
  "name": "Emma Wilson",
  "email": "emma@example.com",
  "password": "password123",
  "role": "handyman",
  "skills": ["painting"],
  "bio": "Interior and exterior painting specialist",
  "location": "Miami, FL",
  "hourlyRate": 40
}
```

### Login

**POST** `/api/auth/login`

**Client Login:**

```json
{
  "email": "alice@example.com",
  "password": "password123"
}
```

**Handyman Login:**

```json
{
  "email": "mike@example.com",
  "password": "password123"
}
```

### Get Current User

**GET** `/api/auth/me`

Headers:

```
Authorization: Bearer <your_jwt_token>
```

---

## 2. User Endpoints

### Get All Handymen

**GET** `/api/users/handymen`

No body required. Optional query parameter:

- `/api/users/handymen?category=plumbing`
- `/api/users/handymen?category=electrical`
- `/api/users/handymen?category=painting`

### Get User Profile

**GET** `/api/users/:id`

Replace `:id` with actual user ID from registration response.

### Update Profile (Protected - requires token)

**PUT** `/api/users/update`

Headers:

```
Authorization: Bearer <your_jwt_token>
```

**Client Update:**

```json
{
  "name": "Alice Johnson Updated",
  "email": "alice.new@example.com"
}
```

**Handyman Update:**

```json
{
  "name": "Mike Smith",
  "skills": ["plumbing", "electrical", "painting"],
  "bio": "Updated bio with more experience details",
  "location": "Brooklyn, NY",
  "hourlyRate": 60
}
```

---

## 3. Job Endpoints

### Create Job (Client Only - Protected)

**POST** `/api/jobs`

Headers:

```
Authorization: Bearer <client_jwt_token>
```

**Job 1 - Plumbing:**

```json
{
  "title": "Fix Leaking Kitchen Faucet",
  "description": "My kitchen faucet has been leaking for a week. Need someone to fix or replace it.",
  "category": "plumbing",
  "location": "123 Main St, New York, NY 10001",
  "budget": 150
}
```

**Job 2 - Electrical:**

```json
{
  "title": "Install New Ceiling Fan",
  "description": "Need to install a ceiling fan in the living room. Fan already purchased.",
  "category": "electrical",
  "location": "456 Oak Ave, Brooklyn, NY 11201",
  "budget": 200
}
```

**Job 3 - Painting:**

```json
{
  "title": "Paint Two Bedrooms",
  "description": "Looking for someone to paint two bedrooms. Approximately 300 sq ft total.",
  "category": "painting",
  "location": "789 Pine St, Queens, NY 11354",
  "budget": 800
}
```

**Job 4 - Cleaning:**

```json
{
  "title": "Deep House Cleaning",
  "description": "Need a thorough deep cleaning of 3-bedroom apartment before moving in.",
  "category": "cleaning",
  "location": "321 Elm St, Manhattan, NY 10002",
  "budget": 300
}
```

**Job 5 - Other:**

```json
{
  "title": "Furniture Assembly",
  "description": "Need help assembling IKEA furniture - bed frame, dresser, and desk.",
  "category": "other",
  "location": "555 Maple Dr, Bronx, NY 10451",
  "budget": 100
}
```

**Job 6 - No Budget:**

```json
{
  "title": "Fix Broken Door Lock",
  "description": "Front door lock is jammed and won't open properly. Need urgent repair.",
  "category": "other",
  "location": "888 Broadway, New York, NY 10003"
}
```

### Get All Jobs (Public)

**GET** `/api/jobs`

Optional query parameters:

- `/api/jobs` (default: all open jobs)
- `/api/jobs?status=open`
- `/api/jobs?status=accepted`
- `/api/jobs?status=completed`
- `/api/jobs?category=plumbing`
- `/api/jobs?category=electrical&status=open`
- `/api/jobs?client=<client_user_id>`

### Get Client's Jobs (Client Only - Protected)

**GET** `/api/jobs/my/jobs`

Headers:

```
Authorization: Bearer <client_jwt_token>
```

### Get Single Job (Public)

**GET** `/api/jobs/:id`

Replace `:id` with actual job ID.

### Update Job Status (Client Only - Protected)

**PUT** `/api/jobs/:id/status`

Headers:

```
Authorization: Bearer <client_jwt_token>
```

**Accept Job (assign handyman):**

```json
{
  "status": "accepted",
  "handyman": "<handyman_user_id>"
}
```

**Mark as Completed:**

```json
{
  "status": "completed"
}
```

---

## 4. Message Endpoints

### Send Message (Protected)

**POST** `/api/messages`

Headers:

```
Authorization: Bearer <your_jwt_token>
```

**Handyman to Client:**

```json
{
  "receiver": "<client_user_id>",
  "job": "<job_id>",
  "text": "Hi! I'm interested in your plumbing job. I have 10+ years of experience and can start tomorrow. My rate is $55/hour."
}
```

**Client to Handyman:**

```json
{
  "receiver": "<handyman_user_id>",
  "job": "<job_id>",
  "text": "Thank you for your interest! Could you provide references from previous clients?"
}
```

**More Message Examples:**

```json
{
  "receiver": "<user_id>",
  "job": "<job_id>",
  "text": "I'm available this weekend if that works for you."
}
```

```json
{
  "receiver": "<user_id>",
  "job": "<job_id>",
  "text": "What time would be best for you? I'm flexible with my schedule."
}
```

```json
{
  "receiver": "<user_id>",
  "job": "<job_id>",
  "text": "I can bring all the necessary tools and materials. The job should take about 2-3 hours."
}
```

### Get User's Inbox (Protected)

**GET** `/api/messages/inbox`

Headers:

```
Authorization: Bearer <your_jwt_token>
```

Optional query parameter:

- `/api/messages/inbox` (all messages)
- `/api/messages/inbox?job=<job_id>` (messages for specific job)

### Get Messages for Specific Job (Protected)

**GET** `/api/messages/job/:jobId`

Headers:

```
Authorization: Bearer <your_jwt_token>
```

Replace `:jobId` with actual job ID.

---

## Testing Workflow

### 1. Setup Phase

1. Register 2 clients (Alice, Bob)
2. Register 4 handymen (Mike, Sarah, David, Emma)
3. Save all user IDs and JWT tokens

### 2. Job Creation Phase (as Client)

1. Login as Alice (client)
2. Create 3-4 jobs with different categories
3. Save all job IDs

### 3. Browse Phase (as Handyman)

1. Login as Mike (handyman)
2. GET `/api/jobs` to see all open jobs
3. GET `/api/jobs?category=plumbing` to filter by skill
4. GET `/api/users/handymen` to see other handymen

### 4. Messaging Phase

1. As Mike (handyman), send message about a plumbing job
2. As Alice (client), check inbox: GET `/api/messages/inbox`
3. As Alice, reply to Mike's message
4. Get conversation: GET `/api/messages/job/:jobId`

### 5. Accept Job Phase (as Client)

1. Login as Alice
2. Update job status to "accepted" with Mike's user ID
3. Verify job status changed

### 6. Complete Job Phase (as Client)

1. Login as Alice
2. Update job status to "completed"
3. Check job history: GET `/api/jobs/my/jobs`

### 7. Profile Management

1. As Mike (handyman), update profile (add new skill)
2. As Alice (client), update name/email
3. GET profile to verify changes

---

## Postman Environment Variables

Create these variables in Postman for easier testing:

```
baseUrl: http://localhost:5000
clientToken: <paste_token_after_client_login>
handymanToken: <paste_token_after_handyman_login>
clientId: <paste_client_user_id>
handymanId: <paste_handyman_user_id>
jobId: <paste_job_id>
```

Then use them as:

- URL: `{{baseUrl}}/api/auth/login`
- Header: `Authorization: Bearer {{clientToken}}`

---

## Common Response Examples

### Successful Registration:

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

### Successful Job Creation:

```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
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

### Error Response:

```json
{
  "success": false,
  "error": "Invalid credentials"
}
```
