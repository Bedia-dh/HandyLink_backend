# Dashboard API Documentation

## Dashboard Endpoints

### Get Dashboard (Universal)

**Endpoint:** `GET /api/dashboard`

**Access:** Protected (requires token)

**Description:** Automatically returns the appropriate dashboard based on user role (client or handyman)

**Headers:**

```
Authorization: Bearer <your_jwt_token>
```

**Success Response (200 OK) - Client:**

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

**Success Response (200 OK) - Handyman:**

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

---

### Get Client Dashboard

**Endpoint:** `GET /api/dashboard/client`

**Access:** Protected (Client only)

**Description:** Get detailed client dashboard with all jobs, statistics, and messages

**Headers:**

```
Authorization: Bearer <client_jwt_token>
```

**Response:** Same as client response above

**What it includes:**

- Job statistics (total jobs, active jobs ,completed jobs , total spent , pending bids )
- Last 5 posted jobs with status (active , pending, completetd)

---

### Get Handyman Dashboard

**Endpoint:** `GET /api/dashboard/handyman`

**Access:** Protected (Handyman only)

**Description:** Get detailed handyman dashboard with available jobs, active work, and statistics

**Headers:**

```
Authorization: Bearer <handyman_jwt_token>
```

**Response:** Same as handyman response above

**What it includes:**

- Statistics (total jobs, active bids , job won, total earnings)
- current bids with different status(completed or pending )

---

## Frontend Integration Examples

### React - Dashboard Page

```javascript
// src/pages/Dashboard.js
import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { apiRequest } from "../services/api";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const data = await apiRequest("/dashboard");
      setDashboardData(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading dashboard...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!dashboardData) return null;

  return (
    <div className="dashboard">
      <h1>Welcome, {dashboardData.user.name}</h1>

      {user.role === "client" ? (
        <ClientDashboard data={dashboardData} />
      ) : (
        <HandymanDashboard data={dashboardData} />
      )}
    </div>
  );
};

// Client Dashboard Component
const ClientDashboard = ({ data }) => {
  return (
    <div className="client-dashboard">
      {/* Statistics Cards */}
      <div className="stats-grid">
        <StatCard title="Total Jobs" value={data.statistics.totalJobs} />
        <StatCard title="Active Jobs" value={data.statistics.activeJobs} />
        <StatCard title="Completed" value={data.statistics.completedJobs} />
        <StatCard
          title="Total Spent"
          value={`$${data.statistics.totalSpent}`}
        />
        <StatCard title="Pending Bids" value={data.statistics.pendingBids} />
        <StatCard title="Messages" value={data.statistics.unreadMessages} />
      </div>

      {/* Recent Jobs */}
      <div className="recent-jobs">
        <h2>Recent Jobs</h2>
        {data.recentJobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>

      {/* Recent Messages */}
      <div className="recent-messages">
        <h2>Recent Messages</h2>
        {data.recentMessages.map((message) => (
          <MessageItem key={message._id} message={message} />
        ))}
      </div>

      {/* Jobs with Active Conversations */}
      <div className="active-conversations">
        <h2>Jobs with Messages</h2>
        {data.activeJobsWithMessages.map((job) => (
          <div key={job._id}>
            <h3>{job.title}</h3>
            <span>{job.messageCount} messages</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Handyman Dashboard Component
const HandymanDashboard = ({ data }) => {
  return (
    <div className="handyman-dashboard">
      {/* Statistics Cards */}
      <div className="stats-grid">
        <StatCard title="Total Jobs" value={data.statistics.totalJobs} />
        <StatCard title="Active Bids" value={data.statistics.activeBids} />
        <StatCard title="Jobs Won" value={data.statistics.jobsWon} />
        <StatCard
          title="Total Earnings"
          value={`$${data.statistics.totalEarnings}`}
        />
        <StatCard title="Messages" value={data.statistics.unreadMessages} />
      </div>

      {/* Available Jobs */}
      <div className="available-jobs">
        <h2>Jobs Matching Your Skills</h2>
        {data.availableJobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>

      {/* Current Bids */}
      <div className="current-bids">
        <h2>My Current Bids</h2>
        {data.currentBids.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>

      {/* Recent Messages */}
      <div className="recent-messages">
        <h2>Recent Messages</h2>
        {data.recentMessages.map((message) => (
          <MessageItem key={message._id} message={message} />
        ))}
      </div>

      {/* Job Market Overview */}
      <div className="market-overview">
        <h2>Job Market by Category</h2>
        {data.jobsByCategory.map((item) => (
          <div key={item._id}>
            <span>{item._id}</span>: {item.count} jobs
          </div>
        ))}
      </div>
    </div>
  );
};

const StatCard = ({ title, value }) => (
  <div className="stat-card">
    <h3>{title}</h3>
    <p className="stat-value">{value}</p>
  </div>
);

const JobCard = ({ job }) => (
  <div className="job-card">
    <h3>{job.title}</h3>
    <p>{job.description}</p>
    <span className="category">{job.category}</span>
    <span className="status">{job.status}</span>
    {job.budget && <span className="budget">${job.budget}</span>}
  </div>
);

const MessageItem = ({ message }) => (
  <div className="message-item">
    <strong>{message.sender.name}</strong> to{" "}
    <strong>{message.receiver.name}</strong>
    <p>{message.text}</p>
    <small>{new Date(message.createdAt).toLocaleString()}</small>
  </div>
);

export default Dashboard;
```

---

## Use Cases

### Client Use Cases:

1. **View job overview** - See all posted jobs and their statuses
2. **Track job progress** - Monitor which jobs are open, accepted, or completed
3. **Check messages** - Quick access to recent conversations
4. **Identify active jobs** - See which jobs have pending handyman inquiries

### Handyman Use Cases:

1. **Find work** - Browse available jobs matching skills
2. **Track active work** - Monitor ongoing jobs
3. **View earnings** - See potential earnings from active jobs
4. **Market insights** - Understand job demand by category
5. **Quick communication** - Access recent messages from clients

---

## Error Responses

- `401` - Not authorized (invalid/missing token)
- `403` - Forbidden (accessing wrong role's dashboard)
- `500` - Server error

---

## Notes for Frontend Developers

1. **Single endpoint simplicity**: Use `GET /api/dashboard` - it automatically returns the correct dashboard
2. **Caching**: Consider caching dashboard data for 30-60 seconds
3. **Real-time updates**: Implement polling or websockets for live message counts
4. **Loading states**: Dashboard aggregates multiple queries, so show proper loading UI
5. **Error handling**: Handle token expiration gracefully
6. **Refresh mechanism**: Add pull-to-refresh or refresh button

---

**Last Updated:** December 17, 2025
