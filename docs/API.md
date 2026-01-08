# API Documentation

## Authentication

### Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "password": "password123",
  "displayName": "Display Name"
}
```

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

### Get Current User
```http
GET /api/auth/me
Authorization: Bearer {token}
```

## Streams

### Create Stream
```http
POST /api/streams
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "My Stream",
  "description": "Stream description",
  "category": "Gaming"
}
```

### Get Live Streams
```http
GET /api/streams/live?category=Gaming&skip=0&take=20
```

### Get Stream by ID
```http
GET /api/streams/:id
```

## Users

### Get User Profile
```http
GET /api/users/:username
```

### Update Profile
```http
PATCH /api/users/profile
Authorization: Bearer {token}
Content-Type: application/json

{
  "displayName": "New Name",
  "bio": "My bio"
}
```

### Follow User
```http
POST /api/users/follow/:userId
Authorization: Bearer {token}
```

### Unfollow User
```http
POST /api/users/unfollow/:userId
Authorization: Bearer {token}
```

## Payments

### Create Subscription
```http
POST /api/payments/subscribe
Authorization: Bearer {token}
Content-Type: application/json

{
  "creatorId": "user-id",
  "tier": "gold"
}
```

### Send Gift
```http
POST /api/payments/gift
Authorization: Bearer {token}
Content-Type: application/json

{
  "creatorId": "user-id",
  "name": "Heart",
  "amount": 5.00,
  "streamId": "stream-id"
}
```

### Get Creator Earnings
```http
GET /api/payments/earnings/:creatorId?startDate=2024-01-01&endDate=2024-01-31
Authorization: Bearer {token}
```

## Discovery

### Get Feed
```http
GET /api/discovery/feed?skip=0&take=20
```

### Get Trending
```http
GET /api/discovery/trending?category=Gaming
```

### Get Recommendations
```http
GET /api/discovery/recommendations
Authorization: Bearer {token}
```

### Search
```http
GET /api/discovery/search?q=gaming&category=Gaming
```

## WebSocket Events

### Connect to Chat
```javascript
const socket = io('ws://localhost:4001')
```

### Join Stream
```javascript
socket.emit('join-stream', {
  streamId: 'stream-id',
  userId: 'user-id'
})
```

### Send Message
```javascript
socket.emit('send-message', {
  streamId: 'stream-id',
  userId: 'user-id',
  content: 'Hello!',
  emotes: {}
})
```

### Listen for Messages
```javascript
socket.on('new-message', (message) => {
  console.log(message)
})
```

### Listen for Viewer Count
```javascript
socket.on('viewer-count', ({ streamId, count }) => {
  console.log(`${count} viewers`)
})
```

## GraphQL

GraphQL playground available at: `http://localhost:4000/graphql`

### Example Query
```graphql
query {
  users(skip: 0, take: 10) {
    id
    username
    displayName
    isVerified
    followerCount
  }
}
```

### Example Mutation
```graphql
mutation {
  followUser(followerId: "user-1", followingId: "user-2") {
    success
  }
}
```
