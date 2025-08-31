import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'

const addTodo = async (text: string) => {
  const input = screen.getByPlaceholderText(/новая задача/i)
  const button = screen.getByRole('button', { name: /добавить/i })
  await userEvent.type(input, text)
  await userEvent.click(button)
}

describe('App — фильтры и очистка выполненных', () => {
  it('фильтры Показывают нужные задачи', async () => {
    render(<App />)

    await addTodo('A')
    await addTodo('B')

    const cbB = screen.getByRole('checkbox', { name: 'B' })
    await userEvent.click(cbB)

    const activeBtn = screen.getByRole('button', { name: /активные/i })
    await userEvent.click(activeBtn)
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.queryByText('B')).not.toBeInTheDocument()

    const doneBtn = screen.getByRole('button', { name: /^выполненные$/i })
    await userEvent.click(doneBtn)
    expect(screen.getByText('B')).toBeInTheDocument()
    expect(screen.queryByText('A')).not.toBeInTheDocument()

    const allBtn = screen.getByRole('button', { name: /^все$/i })
    await userEvent.click(allBtn)
    expect(screen.getByText('A')).toBeInTheDocument()
    expect(screen.getByText('B')).toBeInTheDocument()
  })

  it('очищает выполненные задачи', async () => {
    render(<App />)

    await addTodo('X')
    await addTodo('Y')

    const cbY = screen.getByRole('checkbox', { name: 'Y' })
    await userEvent.click(cbY)

    const clearBtn = screen.getByRole('button', { name: /очистить выполненные/i })
    await userEvent.click(clearBtn)

    expect(screen.getByText('X')).toBeInTheDocument()
    expect(screen.queryByText('Y')).not.toBeInTheDocument()
  })
})
