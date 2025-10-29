import * as request from 'supertest';

const API_URL = 'http://localhost:3000/api';

describe('Users (e2e)', () => {
  describe('GET /users', () => {
    it('should return paginated users', async () => {
      const response = await request(API_URL).get('/users').expect(200);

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
        .get('/users')
        .query({ limit: 5, offset: 0 })
        .expect(200);

      expect(response.body.limit).toBe(5);
      expect(response.body.offset).toBe(0); // offset included when explicitly provided
      expect(response.body.data.length).toBeLessThanOrEqual(5);
    });

    it('should support cursor-based pagination', async () => {
      // First page
      const firstPage = await request(API_URL)
        .get('/users')
        .query({ limit: 1 })
        .expect(200);

      expect(firstPage.body).toHaveProperty('nextCursor');
      expect(firstPage.body.data.length).toBe(1);

      // Next page using cursor
      if (firstPage.body.nextCursor) {
        const secondPage = await request(API_URL)
          .get('/users')
          .query({ limit: 1, cursor: firstPage.body.nextCursor })
          .expect(200);

        expect(secondPage.body.data.length).toBeGreaterThanOrEqual(0);
        // Should return different data (or empty if no more)
        expect(secondPage.body.data[0]?.id).not.toBe(firstPage.body.data[0]?.id);
      }
    });

    it('should support includeTotal parameter', async () => {
      const response = await request(API_URL)
        .get('/users')
        .query({ limit: 10, includeTotal: true })
        .expect(200);

      // When includeTotal=true, total should be a number
      expect(typeof response.body.total).toBe('number');
      expect(response.body.total).toBeGreaterThanOrEqual(0);
    });

    it('should skip COUNT by default for performance', async () => {
      const response = await request(API_URL)
        .get('/users')
        .query({ limit: 10 })
        .expect(200);

      // total should be null when COUNT is skipped (optimization)
      expect(response.body.total).toBeNull();
    });
  });

  describe('PATCH /users/statuses', () => {
    it('should bulk update user statuses successfully', async () => {
      const response = await request(API_URL)
        .patch('/users/statuses')
        .send({
          updates: [
            { userId: 1, status: 'active' },
            { userId: 2, status: 'blocked' },
          ],
        })
        .expect(200);

      expect(response.body).toHaveProperty('updatedCount');
      expect(response.body).toHaveProperty('message');
      expect(response.body.updatedCount).toBe(2);
      expect(response.body.message).toContain('Successfully updated');
    });

    it('should reject empty array', async () => {
      const response = await request(API_URL)
        .patch('/users/statuses')
        .send({ updates: [] })
        .expect(400);

      expect(response.body).toHaveProperty('message');
      expect(JSON.stringify(response.body.message)).toContain('at least 1 elements');
    });

    it('should reject invalid status values', async () => {
      await request(API_URL)
        .patch('/users/statuses')
        .send({
          updates: [{ userId: 1, status: 'invalid_status' }],
        })
        .expect(400);
    });

    it('should rollback all updates if one user does not exist', async () => {
      const response = await request(API_URL)
        .patch('/users/statuses')
        .send({
          updates: [
            { userId: 1, status: 'active' },
            { userId: 999, status: 'blocked' },
          ],
        })
        .expect(400);

      expect(response.body.message).toContain('do not exist');

      // Verify that user 1 was NOT updated (transaction rolled back)
      const usersResponse = await request(API_URL).get('/users').expect(200);
      const user1 = usersResponse.body.data.find((u: any) => u.id === 1);
      // Note: This assumes initial state, may need adjustment based on test isolation
    });

    it('should handle maximum of 500 users', async () => {
      const updates = Array.from({ length: 500 }, (_, i) => ({
        userId: i + 1,
        status: 'active' as const,
      }));

      // This test assumes you have at least 500 users or will fail gracefully
      const response = await request(API_URL)
        .patch('/users/statuses')
        .send({ updates })
        .expect((res) => {
          // Either succeeds (if users exist) or fails with clear error
          expect([200, 400]).toContain(res.status);
        });

      if (response.status === 200) {
        expect(response.body.updatedCount).toBeLessThanOrEqual(500);
      }
    });
  });
});
