import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { App } from './App'

describe('todo list', () => {
  beforeEach(() => {
    render(<App />)
  })

  it('displays the initial tasks', () => {
    expect(screen.getByText('HTML&CSS')).toBeInTheDocument()
    expect(screen.getByText('JS')).toBeInTheDocument()
    expect(screen.getByText('ReactJS')).toBeInTheDocument()
  })

  it('creates one task from the add button', async () => {
    const user = userEvent.setup()
    await user.type(screen.getByRole('textbox'), 'Read a book')
    await user.click(screen.getByRole('button', { name: '+' }))

    expect(screen.getAllByText('Read a book')).toHaveLength(1)
  })

  it('does not create a task when the title is blank', async () => {
    const user = userEvent.setup()
    await user.type(screen.getByRole('textbox'), '   ')
    await user.click(screen.getByRole('button', { name: '+' }))

    expect(screen.getByText('enter valid title')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
  })

  it('creates a task when Enter is pressed', async () => {
    const user = userEvent.setup()
    await user.type(screen.getByRole('textbox'), 'Practice TypeScript{Enter}')

    expect(screen.getByText('Practice TypeScript')).toBeInTheDocument()
  })

  it('filters tasks by active and completed status', async () => {
    const user = userEvent.setup()

    await user.click(screen.getByRole('button', { name: 'Active' }))
    expect(screen.getByText('ReactJS')).toBeInTheDocument()
    expect(screen.queryByText('HTML&CSS')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Completed' }))
    expect(screen.getByText('HTML&CSS')).toBeInTheDocument()
    expect(screen.getByText('JS')).toBeInTheDocument()
    expect(screen.queryByText('ReactJS')).not.toBeInTheDocument()
  })

  it('updates a task completion status', async () => {
    const user = userEvent.setup()
    const taskItem = screen.getByText('ReactJS').closest('li')
    if (!taskItem) {
      throw new Error('ReactJS task item was not rendered')
    }

    const checkbox = within(taskItem).getByRole('checkbox')
    expect(checkbox).not.toBeChecked()

    await user.click(checkbox)

    expect(checkbox).toBeChecked()
    expect(within(taskItem).getByText('ReactJS')).toHaveClass('task-done')
  })

  it('gives each task checkbox an accessible name', () => {
    expect(screen.getByRole('checkbox', { name: 'ReactJS' })).toBeInTheDocument()
  })

  it('deletes a task', async () => {
    const user = userEvent.setup()
    const taskItem = screen.getByText('JS').closest('li')
    if (!taskItem) {
      throw new Error('JS task item was not rendered')
    }

    await user.click(within(taskItem).getByRole('button', { name: 'x' }))

    expect(screen.queryByText('JS')).not.toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })
})
