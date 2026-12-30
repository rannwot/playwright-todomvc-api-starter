import apiPostCases from '../../data/api-post-cases.json';
import { expect, test } from '../fixtures';

test.describe('JSONPlaceholder API', () => {
  test('returns a post with the expected shape', async ({ api }) => {
    const response = await api.getPost(1);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toEqual(
      expect.objectContaining({
        id: 1,
        userId: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String),
      }),
    );
    expect(body.title.length).toBeGreaterThan(0);
  });

  test('filters posts by userId', async ({ api }) => {
    const response = await api.listPosts({ userId: 1 });
    expect(response.status()).toBe(200);

    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });

  test('creates a post and echoes the payload', async ({ api }) => {
    const payload = {
      title: 'QA starter post',
      body: 'Created by the Playwright API suite',
      userId: 1,
    };

    const response = await api.createPost(payload);
    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toEqual(expect.objectContaining(payload));
    expect(body.id).toEqual(expect.any(Number));
  });

  test('updates a post and returns the new title', async ({ api }) => {
    const payload = {
      id: 1,
      title: 'Updated from API test',
      body: 'JSONPlaceholder simulates writes',
      userId: 1,
    };

    const response = await api.updatePost(1, payload);
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(expect.objectContaining({ title: payload.title }));
  });

  test('deletes a post with a success status', async ({ api }) => {
    const response = await api.deletePost(1);
    expect(response.status()).toBe(200);
  });

  test('returns 404 for a missing post', async ({ api }) => {
    const response = await api.getPost(999999);
    expect(response.status()).toBe(404);
  });

  test('returns 404 for a non-numeric post id', async ({ api }) => {
    const response = await api.getPost('not-a-post');
    expect(response.status()).toBe(404);
  });

  test('returns a user record for a known id', async ({ api }) => {
    const response = await api.getUser(1);
    expect(response.status()).toBe(200);

    const user = await response.json();
    expect(user.id).toBe(1);
    expect(user.email).toEqual(expect.any(String));
  });

  test('returns 404 for a missing user', async ({ api }) => {
    const response = await api.getUser(999999);
    expect(response.status()).toBe(404);
  });

  for (const apiCase of apiPostCases) {
    test(`data-driven GET /posts/${apiCase.id} -> ${apiCase.expectedStatus}`, async ({ api }) => {
      const response = await api.getPost(apiCase.id);
      expect(response.status()).toBe(apiCase.expectedStatus);

      if (apiCase.expectedStatus === 200) {
        const body = await response.json();
        expect(body.id).toBe(apiCase.id);
      }
    });
  }
});
