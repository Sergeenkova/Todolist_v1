import { type ChangeEvent, type KeyboardEvent, useState } from 'react'
import type { FilterValues, Task } from './App'
import { Button } from './Button'

type Props = {
  title: string
  tasks: Task[]
  filter: FilterValues
  deleteTask: (taskId: string) => void
  changeFilter: (filter: FilterValues) => void
  createTask: (title: string) => void
  changeTaskStatus: (taskId: Task['id'], isDone: Task['isDone']) => void
}

export const TodolistItem = ({
  title,
  tasks,
  filter,
  deleteTask,
  changeFilter,
  createTask,
  changeTaskStatus,
}: Props) => {
  const [taskTitle, setTaskTitle] = useState('')
  const [taskInputError, setTaskInputError] = useState(false)

  const createTaskHandler = () => {
    const trimmedTitle = taskTitle.trim()
    if (!trimmedTitle) {
      setTaskInputError(true)
      return
    }

    createTask(trimmedTitle)
    setTaskTitle('')
  }

  const changeTaskTitleHandler = (event: ChangeEvent<HTMLInputElement>) => {
    if (taskInputError) {
      setTaskInputError(false)
    }
    setTaskTitle(event.currentTarget.value)
  }

  const createTaskOnEnterHandler = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      createTaskHandler()
    }
  }

  return (
    <div>
      <h3>{title}</h3>
      <div>
        <input
          value={taskTitle}
          onChange={changeTaskTitleHandler}
          onKeyDown={createTaskOnEnterHandler}
          className={taskInputError ? 'task-input-error' : ''}
        />
        <Button title={'+'} onClick={createTaskHandler} />
        {taskInputError && <div style={{ color: 'red' }}>enter valid title</div>}
      </div>
      {tasks.length === 0 ? (
        <p>Задач нет</p>
      ) : (
        <ul>
          {tasks.map((task) => {
            const deleteTaskHandler = () => {
              deleteTask(task.id)
            }
            const onChangeSetTaskStatusHandler = (e: ChangeEvent<HTMLInputElement>) => {
              changeTaskStatus(task.id, e.currentTarget.checked)
            }

            return (
              <li key={task.id}>
                <input
                  type="checkbox"
                  checked={task.isDone}
                  onChange={onChangeSetTaskStatusHandler}
                />
                <span className={task.isDone ? 'task-done' : 'task'}>{task.title}</span>
                <Button title={'x'} onClick={deleteTaskHandler} />
              </li>
            )
          })}
        </ul>
      )}
      <div>
        <Button
          title={'All'}
          className={filter === 'all' ? 'btn-filter-active' : ''}
          onClick={() => changeFilter('all')}
        />
        <Button
          title={'Active'}
          className={filter === 'active' ? 'btn-filter-active' : ''}
          onClick={() => changeFilter('active')}
        />
        <Button
          title={'Completed'}
          className={filter === 'completed' ? 'btn-filter-active' : ''}
          onClick={() => changeFilter('completed')}
        />
      </div>
    </div>
  )
}
