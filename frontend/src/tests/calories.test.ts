import request from 'supertest';
import app from '../src/app';

describe('Calories API', () => {
  it('should estimate calories', async () => {
    const res = await request(app)
      .post('/api/calories')
      .send({ input: '2 eggs on toast' })
      .expect(200);

    expect(res.body).toHaveProperty('meal');
    expect(res.body).toHaveProperty('totalCalories');
    expect(Array.isArray(res.body.breakdown)).toBe(true);
  });
});
