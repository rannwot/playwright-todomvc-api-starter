import userPostCounts from '../../data/user-post-counts.json';
import { countRows } from '../../src/db/local-sqlite';
import { expect, test } from '../fixtures';

test.describe('Local SQLite validation', () => {
  test('seeds the expected user and post totals', async ({ db }) => {
    expect(countRows(db, 'SELECT COUNT(*) AS count FROM users')).toBe(3);
    expect(countRows(db, 'SELECT COUNT(*) AS count FROM posts')).toBe(5);
    expect(countRows(db, 'SELECT COUNT(*) AS count FROM users WHERE active = 1')).toBe(2);
  });

  test('joins published posts to active users', async ({ db }) => {
    const rows = db
      .prepare(
        `SELECT users.name, posts.title
         FROM posts
         JOIN users ON users.id = posts.user_id
         WHERE posts.published = 1 AND users.active = 1
         ORDER BY posts.id`,
      )
      .all() as Array<{ name: string; title: string }>;

    expect(rows).toEqual([
      { name: 'Ada Lovelace', title: 'Draft the smoke checklist' },
      { name: 'Alan Turing', title: 'API contract cases' },
      { name: 'Alan Turing', title: 'Selector review' },
    ]);
  });

  test('returns no row for a missing user id', async ({ db }) => {
    const row = db.prepare('SELECT id, email FROM users WHERE id = ?').get(404);
    expect(row).toBeUndefined();
  });

  test('rejects a duplicate email', async ({ db }) => {
    expect(() => {
      db.prepare('INSERT INTO users (email, name, active) VALUES (?, ?, ?)').run(
        'ada.qa@example.com',
        'Duplicate Ada',
        1,
      );
    }).toThrow(/UNIQUE constraint failed/);
  });

  test('rejects a post for an unknown user', async ({ db }) => {
    expect(() => {
      db.prepare('INSERT INTO posts (user_id, title, published) VALUES (?, ?, ?)').run(
        99,
        'Orphan post',
        0,
      );
    }).toThrow(/FOREIGN KEY constraint failed/);
  });

  for (const expected of userPostCounts) {
    test(`data-driven post counts for user ${expected.userId}`, async ({ db }) => {
      expect(countRows(db, 'SELECT COUNT(*) AS count FROM posts WHERE user_id = ?', [expected.userId])).toBe(
        expected.totalCount,
      );
      expect(
        countRows(db, 'SELECT COUNT(*) AS count FROM posts WHERE user_id = ? AND published = 1', [
          expected.userId,
        ]),
      ).toBe(expected.publishedCount);
    });
  }
});
