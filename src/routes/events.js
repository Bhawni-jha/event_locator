const express = require('express');
const Event = require('../models/Event');

const router = express.Router();

// Create event
router.post('/', async (req, res) => {
  try {
    const { title, description, coordinates, startAt, endAt } = req.body;
    if (!title || !coordinates || !Array.isArray(coordinates) || coordinates.length !== 2 || !startAt) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const event = await Event.create({
      title,
      description,
      location: { type: 'Point', coordinates },
      startAt,
      endAt
    });

    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ startAt: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search nearby events MUST come before /:id route
router.get('/nearby', async (req, res) => {
  try {
    const { lng, lat, maxDistance = 5000 } = req.query;
    if (!lng || !lat) return res.status(400).json({ error: 'lng and lat required' });

    const events = await Event.find({
      location: {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: parseInt(maxDistance, 10)
        }
      }
    });

    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get event by id
router.get('/:id', async (req, res) => {
  try {
    const ev = await Event.findById(req.params.id);
    if (!ev) return res.status(404).json({ error: 'Not found' });
    res.json(ev);
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update event
router.put('/:id', async (req, res) => {
  try {
    const updated = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete event
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Event.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
