import { expect, type Locator, type Page } from '@playwright/test';
import { env } from '../config/env';

export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;
  readonly clearCompletedButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.todoCount = page.getByTestId('todo-count');
    this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
  }

  async goto(): Promise<void> {
    await this.page.goto(env.todoPath);
    await expect(this.newTodoInput).toBeVisible();
  }

  async addTodo(title: string): Promise<void> {
    await this.newTodoInput.fill(title);
    await this.newTodoInput.press('Enter');
  }

  todoByTitle(title: string): Locator {
    return this.todoItems.filter({ hasText: title });
  }

  async completeTodo(title: string): Promise<void> {
    await this.todoByTitle(title).getByRole('checkbox').check();
  }

  async editTodo(currentTitle: string, nextTitle: string): Promise<void> {
    const item = this.todoByTitle(currentTitle);
    await item.dblclick();
    const editor = item.getByRole('textbox');
    await editor.fill(nextTitle);
    await editor.press('Enter');
  }

  async filterBy(name: 'All' | 'Active' | 'Completed'): Promise<void> {
    await this.page.getByRole('link', { name, exact: true }).click();
  }

  async clearCompleted(): Promise<void> {
    await this.clearCompletedButton.click();
  }

  async expectVisibleTitles(titles: string[]): Promise<void> {
    await expect(this.todoItems).toHaveText(titles);
  }

  async expectItemCount(count: number): Promise<void> {
    await expect(this.todoItems).toHaveCount(count);
  }
}
