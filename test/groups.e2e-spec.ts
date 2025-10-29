import * as request from 'supertest';

const API_URL = 'http://localhost:3000/api';

describe('Groups (e2e)', () => {
  describe('GET /groups', () => {
    it('should return paginated groups', async () => {
      const response = await request(API_URL).get('/groups').expect(200);

      expect(response.body).toHaveProperty('data');
      expect(response.body).toHaveProperty('limit');
      expect(response.body).toHaveProperty('nextCursor');
      expect(response.body).toHaveProperty('hasMore');
      expect(Array.isArray(response.body.data)).toBe(true);
      // total can be null (when COUNT is skipped for performance)
      expect(response.body.total === null || typeof response.body.total === 'number').toBe(true);
    });

    it('should respect pagination parameters with offset', async () => {
      const response = await request(API_URL)
        .get('/groups')
        .query({ limit: 5, offset: 0 })
        .expect(200);

      expect(response.body.limit).toBe(5);
      expect(response.body.offset).toBe(0); // offset included when explicitly provided
      expect(response.body.data.length).toBeLessThanOrEqual(5);
    });

    it('should support cursor-based pagination', async () => {
      // First page
      const firstPage = await request(API_URL)
        .get('/groups')
        .query({ limit: 1 })
        .expect(200);

      expect(firstPage.body).toHaveProperty('nextCursor');
      expect(firstPage.body.data.length).toBe(1);

      // Next page using cursor
      if (firstPage.body.nextCursor) {
        const secondPage = await request(API_URL)
          .get('/groups')
          .query({ limit: 1, cursor: firstPage.body.nextCursor })
          .expect(200);

        expect(secondPage.body.data.length).toBeGreaterThanOrEqual(0);
        // Should return different data (or empty if no more)
        expect(secondPage.body.data[0]?.id).not.toBe(firstPage.body.data[0]?.id);
      }
    });

    it('should support includeTotal parameter', async () => {
      const response = await request(API_URL)
        .get('/groups')
        .query({ limit: 10, includeTotal: true })
        .expect(200);

      // When includeTotal=true, total should be a number
      expect(typeof response.body.total).toBe('number');
      expect(response.body.total).toBeGreaterThanOrEqual(0);
    });

    it('should skip COUNT by default for performance', async () => {
      const response = await request(API_URL)
        .get('/groups')
        .query({ limit: 10 })
        .expect(200);

      // total should be null when COUNT is skipped (optimization)
      expect(response.body.total).toBeNull();
    });

    it('should return groups with status field', async () => {
      const response = await request(API_URL).get('/groups').expect(200);

      if (response.body.data.length > 0) {
        const group = response.body.data[0];
        expect(group).toHaveProperty('id');
        expect(group).toHaveProperty('name');
        expect(group).toHaveProperty('status');
        expect(group).toHaveProperty('createdAt');
        expect(['empty', 'NotEmpty']).toContain(group.status);
      }
    });
  });
});
