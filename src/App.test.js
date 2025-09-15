import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event'
import App from './App';

describe('ToDo List', () => {
  it('renders ToDo List header', () => {
    render(<App />);
    const headerElement = screen.getByText(/ToDo List/i);
    expect(headerElement).toBeInTheDocument();
  });

  it('renders input field and add button', () => {
    render(<App />);
    const inputElement = screen.getByLabelText(/Add a task/i);
    const buttonElement = screen.getByRole('button', { name: /Add/i });
    expect(inputElement).toBeInTheDocument();
    expect(buttonElement).toBeInTheDocument();
  });

  it('adds a new todo item', async () => {
    act(() => {
      render(<App />);
    });

    const inputElement = screen.getByRole('textbox', { name: /Add a task/i });
    const buttonElement = screen.getByRole('button', { name: /Add/i });

    act(() => {
      userEvent.type(inputElement, 'New Task');
      userEvent.click(buttonElement);
    });

    await waitFor(() => {
      const todoItem = within(screen.getByRole('list')).getByText('New Task');
      expect(todoItem).toBeInTheDocument();
    });
  });

  it('edits a todo item', async () => {
    act(() => {
      render(<App />);
    });

    const inputElement = screen.getByRole('textbox', { name: /Add a task/i });
    const buttonElement = screen.getByRole('button', { name: /Add/i });

    act(() => {
      userEvent.type(inputElement, 'Task to be edited');
      userEvent.click(buttonElement);
    });

    await waitFor(() => {
      const todoItem = screen.getByText('Task to be edited');
      expect(todoItem).toBeInTheDocument();
    });

    const editButton = screen.getByRole('button', { name: /Edit task/i });
    act(() => {
      userEvent.click(editButton);
    });


    await waitFor(() => {
      const editInput = screen.getByPlaceholderText('Edit task');
      expect(editInput).toBeInTheDocument();
    });

    act(() => {
      const editInput = screen.getByPlaceholderText('Edit task');
      userEvent.clear(editInput);
      userEvent.type(editInput, 'Edited Task');
      userEvent.type(editInput, '{enter}');
    });

    await waitFor(() => {
      const editedItem = screen.getByText('Edited Task');
      expect(editedItem).toBeInTheDocument();
    });

    await waitFor(() => {
      const oldItem = screen.queryByText('Task to be edited');
      expect(oldItem).not.toBeInTheDocument();
    });

  });

  it('deletes a todo item', async () => {
    act(() => {
      render(<App />);
    });

    const inputElement = screen.getByRole('textbox', { name: /Add a task/i });
    const buttonElement = screen.getByRole('button', { name: /Add/i });

    act(() => {
      userEvent.type(inputElement, 'Task to be deleted');
      userEvent.click(buttonElement);
    });

    await waitFor(() => {
      const todoItem = screen.getByText('Task to be deleted');
      expect(todoItem).toBeInTheDocument();
    });

    const deleteButton = screen.getByRole('button', { name: /Delete task/i });
    act(() => {
      userEvent.click(deleteButton);
    });

    await waitFor(() => {
      const todoItem = screen.queryByText('Task to be deleted');
      expect(todoItem).not.toBeInTheDocument();
    });
  });

  it('remaining todos should display', async () => {
    act(() => {
      render(<App />);
    });

    const inputElement = screen.getByRole('textbox', { name: /Add a task/i });
    const buttonElement = screen.getByRole('button', { name: /Add/i });

    act(() => {
      userEvent.type(inputElement, 'New Task');
      userEvent.click(buttonElement);
    });

    await waitFor(() => {
      const todoItem = screen.getByText('New Task');
      expect(todoItem).toBeInTheDocument();

      expect(screen.queryByText('Remaining: 1')).toBeInTheDocument();
    });

  });

   it('click checkbox to mark as done', async () => {
    act(() => {
      render(<App />);
    });

    const inputElement = screen.getByRole('textbox', { name: /Add a task/i });
    const buttonElement = screen.getByRole('button', { name: /Add/i });

    act(() => {
      userEvent.type(inputElement, 'Task to be done');
      userEvent.click(buttonElement);
    });

    await waitFor(() => {
      const todoItem = screen.getByText('Task to be done');
      expect(todoItem).toBeInTheDocument();
    });

    const listItem = screen.getByText('Task to be done').closest('li');
    const checkbox = within(listItem).getByRole('checkbox');

    act(() => {
      userEvent.click(checkbox);
    });

    await waitFor(() => {
      expect(checkbox).toBeChecked();
      expect(screen.getByText('Remaining: 0')).toBeInTheDocument();
    });
  });
});