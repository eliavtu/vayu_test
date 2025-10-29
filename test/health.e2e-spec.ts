import * as request from 'supertest';

const API_URL = 'http://localhost:3000/api';

describe('Health (e2e)', () => {
  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(API_URL).get('/health').expect(200);

      expect(response.body).toHaveProperty('status');
      expect(response.body.status).toBe('ok');
    });
  });
});
