import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../app';

const app = createApp();

describe('API surface', () => {
  it('returns 404 for unknown routes', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
  });

  it('rejects an invalid contact payload with 400', async () => {
    const res = await request(app).post('/api/contact').send({ name: 'a' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});
