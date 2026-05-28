#!/bin/bash

# Event Locator API - Quick Testing Script
BASE_URL="http://localhost:3003"
API_URL="$BASE_URL/api"

echo "=================================="
echo "Event Locator API - Testing Script"
echo "=================================="
echo ""

# 1. Health Check
echo "1. Health Check"
curl -s $BASE_URL/ | jq .
echo ""

# 2. Create Event
echo "2. Create Event"
EVENT=$(curl -s -X POST $API_URL/events \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Tech Conference 2026",
    "coordinates": [77.5946, 12.9716],
    "startAt": "2026-06-15T09:00:00Z"
  }')

EVENT_ID=$(echo $EVENT | jq -r '._id')
echo $EVENT | jq .
echo "Event ID: $EVENT_ID"
echo ""

# 3. Get All Events
echo "3. Get All Events"
curl -s $API_URL/events | jq .
echo ""

# 4. Get Event by ID
echo "4. Get Event by ID"
curl -s $API_URL/events/$EVENT_ID | jq .
echo ""

# 5. Nearby Search
echo "5. Find Nearby Events (5km)"
curl -s "$API_URL/events/nearby?lng=77.5946&lat=12.9716&maxDistance=5000" | jq .
echo ""

echo "=================================="
echo "Testing Complete!"
echo "=================================="
