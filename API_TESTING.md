# API Testing Guide - Event Locator

## 📋 Quick Start

### Option 1: Using cURL (Command Line)
```bash
# Health Check
curl http://localhost:3003/

# Create Event
curl -X POST http://localhost:3003/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tech Conference",
    "coordinates": [77.5946, 12.9716],
    "startAt": "2026-06-15T09:00:00Z"
  }'

# Get All Events
curl http://localhost:3003/api/events

# Get Event by ID (replace with actual ID)
curl http://localhost:3003/api/events/507f191e810c19729de860ea

# Update Event
curl -X PUT http://localhost:3003/api/events/507f191e810c19729de860ea \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Event"}'

# Delete Event
curl -X DELETE http://localhost:3003/api/events/507f191e810c19729de860ea

# Find Nearby Events (5km)
curl "http://localhost:3003/api/events/nearby?lng=77.5946&lat=12.9716&maxDistance=5000"

# Find Nearby Events (2km)
curl "http://localhost:3003/api/events/nearby?lng=77.5946&lat=12.9716&maxDistance=2000"
```

---

## 📊 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/api/events` | Create event |
| GET | `/api/events` | Get all events |
| GET | `/api/events/:id` | Get event by ID |
| PUT | `/api/events/:id` | Update event |
| DELETE | `/api/events/:id` | Delete event |
| GET | `/api/events/nearby?lng=X&lat=Y&maxDistance=M` | Find nearby events |

---

## ✅ Test Scenarios

### 1. Create Event
```bash
curl -X POST http://localhost:3003/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tech Conference 2026",
    "description": "Annual tech conference",
    "coordinates": [77.5946, 12.9716],
    "startAt": "2026-06-15T09:00:00Z",
    "endAt": "2026-06-15T17:00:00Z"
  }'
```

**Expected Response (201):**
```json
{
  "_id": "...",
  "title": "Tech Conference 2026",
  "coordinates": [77.5946, 12.9716],
  "startAt": "2026-06-15T09:00:00.000Z"
}
```

---

### 2. Get All Events
```bash
curl http://localhost:3003/api/events
```

**Expected Response (200):**
```json
[
  {
    "_id": "...",
    "title": "Tech Conference 2026",
    ...
  }
]
```

---

### 3. Geolocation Search
```bash
curl "http://localhost:3003/api/events/nearby?lng=77.5946&lat=12.9716&maxDistance=5000"
```

**Expected Response (200):**
Array of events within radius

---

### 4. Error Cases

Missing required fields:
```bash
curl -X POST http://localhost:3003/api/events \
  -H "Content-Type: application/json" \
  -d '{"title": "Event"}'
```
**Expected Response (400):** `{"error": "Missing required fields"}`

---

## 🔍 Sample Coordinates (Bangalore)

| Location | Coordinates |
|----------|-------------|
| MG Road | 77.5946, 12.9716 |
| Indiranagar | 77.6245, 12.9352 |
| Koramangala | 77.6245, 12.9352 |
| Whitefield | 77.7499, 12.9698 |

---

## 📝 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK (GET, PUT, DELETE) |
| 201 | Created (POST) |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Server Error |

---

## 🚀 Using Postman

1. Open Postman
2. Import `postman_collection.json`
3. Set base URL: `http://localhost:3003`
4. Execute requests

---

## 💡 Testing Tips

- Create multiple events at different coordinates
- Test nearby search with various distances (1km, 2km, 5km)
- Test error cases (missing fields, invalid ID)
- Verify sorting by start date
- Test CRUD operations in sequence

