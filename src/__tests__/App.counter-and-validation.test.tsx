import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

const addTodo = async (text: string) => {
  const input = screen.getByPlaceholderText(/новая задача/i)
  const button = screen.getByRole('button', { name: /добавить/i })
  await userEvent.type(input, text)
  await userEvent.click(button)
}

describe('App — счётчик и валидация ввода', () => {
  it('обновляет счётчик оставшихся', async () => {
    render(<App />)

    const counter = () => screen.getByText(/осталось:/i)

    expect(counter()).toHaveTextContent(/0/i)

    await addTodo('A')
    await addTodo('B')
    expect(counter()).toHaveTextContent(/2/)

    const cbA = screen.getByRole('checkbox', { name: 'A' })
    await userEvent.click(cbA)
    expect(counter()).toHaveTextContent(/1/)
  })

  it('не добавляет пустые или пробельные значения', async () => {
    render(<App />)

    const input = screen.getByPlaceholderText(/новая задача/i)
    const button = screen.getByRole('button', { name: /добавить/i })

    await userEvent.type(input, '   ')
    await userEvent.click(button)

    expect(screen.queryByRole('button', { name: /удалить/i })).not.toBeInTheDocument()
  })
})
