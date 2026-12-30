import todoCases from '../../data/todo-cases.json';
import { expect, test } from '../fixtures';

test.describe('TodoMVC UI', () => {
  test('adds a todo and shows the remaining count', async ({ todoPage }) => {
    await todoPage.addTodo('Ship the starter suite');

    await todoPage.expectVisibleTitles(['Ship the starter suite']);
    await expect(todoPage.todoCount).toContainText('1');
    await expect(todoPage.todoByTitle('Ship the starter suite')).not.toHaveClass(/completed/);
  });

  test('completes a todo and filters the list', async ({ todoPage }) => {
    await todoPage.addTodo('Keep this active');
    await todoPage.addTodo('Mark this done');
    await todoPage.completeTodo('Mark this done');

    await todoPage.filterBy('Active');
    await todoPage.expectVisibleTitles(['Keep this active']);

    await todoPage.filterBy('Completed');
    await todoPage.expectVisibleTitles(['Mark this done']);

    await todoPage.filterBy('All');
    await todoPage.expectItemCount(2);
  });

  test('edits an existing todo', async ({ todoPage }) => {
    await todoPage.addTodo('Old title');
    await todoPage.editTodo('Old title', 'Updated title');

    await todoPage.expectVisibleTitles(['Updated title']);
    await expect(todoPage.todoByTitle('Old title')).toHaveCount(0);
  });

  test('clears completed todos and keeps active ones', async ({ todoPage }) => {
    await todoPage.addTodo('Still open');
    await todoPage.addTodo('Already finished');
    await todoPage.completeTodo('Already finished');
    await todoPage.clearCompleted();

    await todoPage.expectVisibleTitles(['Still open']);
    await expect(todoPage.clearCompletedButton).toHaveCount(0);
  });

  test('does not add an empty todo', async ({ todoPage }) => {
    await todoPage.addTodo('');
    await todoPage.expectItemCount(0);
    await expect(todoPage.todoCount).toHaveCount(0);
  });

  test('does not add a whitespace-only todo', async ({ todoPage }) => {
    await todoPage.addTodo('   ');
    await todoPage.expectItemCount(0);
  });

  test('shows no completed items when every todo is still active', async ({ todoPage }) => {
    await todoPage.addTodo('Only active work');
    await todoPage.filterBy('Completed');
    await todoPage.expectItemCount(0);
  });

  for (const todoCase of todoCases) {
    test(`data-driven todo: ${todoCase.title}`, async ({ todoPage }) => {
      await todoPage.addTodo(todoCase.title);

      if (todoCase.complete) {
        await todoPage.completeTodo(todoCase.title);
        await expect(todoPage.todoByTitle(todoCase.title)).toHaveClass(/completed/);
        await expect(todoPage.todoCount).toContainText('0');
      } else {
        await expect(todoPage.todoByTitle(todoCase.title)).not.toHaveClass(/completed/);
        await expect(todoPage.todoCount).toContainText('1');
      }
    });
  }
});
