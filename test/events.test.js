const request = require('supertest');
const mockingoose = require('mockingoose');
const app = require('../src/app');
const Event = require('../src/models/Event');

describe('Events API', () => {
  beforeEach(() => {
    mockingoose.resetAll();
  });

  test('Health check returns ok', async () => {
    const res = await request(app).get('/');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  test('Create event returns 201', async () => {
    const payload = {
      title: 'Test Event',
      description: 'Test description',
      coordinates: [77.0, 12.0],
      startAt: new Date().toISOString()
    };

    mockingoose(Event).toReturn({
      _id: '507f191e810c19729de860ea',
      ...payload,
      location: { type: 'Point', coordinates: payload.coordinates }
    }, 'save');

    const res = await request(app).post('/api/events').send(payload);
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Test Event');
  });

  test('Get all events returns 200', async () => {
    mockingoose(Event).toReturn([
      { _id: '1', title: 'Event 1' },
      { _id: '2', title: 'Event 2' }
    ], 'find');

    const res = await request(app).get('/api/events');
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);
  });

  test('Get event by id returns 200', async () => {
    mockingoose(Event).toReturn(
      { _id: '507f191e810c19729de860ea', title: 'Test Event' },
      'findOne'
    );

    const res = await request(app).get('/api/events/507f191e810c19729de860ea');
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Test Event');
  });

  test('Update event returns 200', async () => {
    mockingoose(Event).toReturn(
      { _id: '507f191e810c19729de860ea', title: 'Updated Event' },
      'findOneAndUpdate'
    );

    const res = await request(app).put('/api/events/507f191e810c19729de860ea').send({ title: 'Updated Event' });
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Updated Event');
  });

  test('Delete event returns 200', async () => {
    mockingoose(Event).toReturn(
      { _id: '507f191e810c19729de860ea' },
      'findOneAndDelete'
    );

    const res = await request(app).delete('/api/events/507f191e810c19729de860ea');
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  test('Nearby search returns 200', async () => {
    mockingoose(Event).toReturn([
      { _id: '1', title: 'Nearby Event' }
    ], 'find');

    const res = await request(app).get('/api/events/nearby').query({
      lng: 77.0,
      lat: 12.0,
      maxDistance: 5000
    });
    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test('Create event with missing fields returns 400', async () => {
    const res = await request(app).post('/api/events').send({
      title: 'Event without coords'
    });
    expect(res.status).toBe(400);
  });

  test('Nearby search with missing params returns 400', async () => {
    const res = await request(app).get('/api/events/nearby').query({});
    expect(res.status).toBe(400);
  });
});
