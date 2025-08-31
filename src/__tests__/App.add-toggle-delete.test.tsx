import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

const addTodo = async (text: string) => {
  const input = screen.getByPlaceholderText(/новая задача/i)
  const button = screen.getByRole('button', { name: /добавить/i })
  await userEvent.type(input, text)
  await userEvent.click(button)
}

describe('App — добавление/переключение/удаление', () => {
  it('добавляет задачу и пишет в localStorage', async () => {
    render(<App />)

    await addTodo('Купить хлеб')

    expect(screen.getByText('Купить хлеб')).toBeInTheDocument()

    const raw = localStorage.getItem('todos_v3')
    expect(raw).toBeTruthy()
    expect(raw!).toMatch(/Купить хлеб/)
  })

  it('переключает выполненность по чекбоксу', async () => {
    render(<App />)

    await addTodo('Сделать зарядку')

    const checkbox = screen.getByRole('checkbox', { name: /сделать зарядку/i })
    expect(checkbox).not.toBeChecked()

    await userEvent.click(checkbox)
    expect(checkbox).toBeChecked()

    await userEvent.click(checkbox)
    expect(checkbox).not.toBeChecked()
  })

  it('удаляет задачу', async () => {
    render(<App />)

    await addTodo('Вынести мусор')

    const deleteBtn = screen.getByRole('button', { name: /удалить/i })
    await userEvent.click(deleteBtn)

    expect(screen.queryByText('Вынести мусор')).not.toBeInTheDocument()
  })
})
