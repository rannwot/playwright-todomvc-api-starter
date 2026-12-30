import { test as base, expect } from '@playwright/test';
import { DatabaseSync } from 'node:sqlite';
import { JsonPlaceholderClient } from '../src/api/json-placeholder-client';
import { createSeededDatabase } from '../src/db/local-sqlite';
import { TodoPage } from '../src/pages/todo-page';

type Fixtures = {
  todoPage: TodoPage;
  api: JsonPlaceholderClient;
  db: DatabaseSync;
};

export const test = base.extend<Fixtures>({
  todoPage: async ({ page }, use) => {
    const todoPage = new TodoPage(page);
    await todoPage.goto();
    await use(todoPage);
  },

  api: async ({ request }, use) => {
    await use(new JsonPlaceholderClient(request));
  },

  db: async ({}, use) => {
    const db = createSeededDatabase();
    await use(db);
    db.close();
  },
});

export { expect };
