# Event Locator

Simple REST API for storing and searching events by geolocation using Node.js, Express and MongoDB.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Start local MongoDB (or set MONGO_URI env var) and run:

```bash
npm start
```

3. Run tests (uses in-memory MongoDB):

```bash
npm test
```

API endpoints

- GET / -> health
- POST /api/events -> create event { title, description, coordinates: [lng, lat], startAt, endAt }
- GET /api/events -> list
- GET /api/events/:id -> get
- PUT /api/events/:id -> update
- DELETE /api/events/:id -> delete
- GET /api/events/nearby?lng=..&lat=..&maxDistance=meters -> search nearby
