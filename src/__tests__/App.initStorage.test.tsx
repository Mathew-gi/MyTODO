import { render, screen } from '@testing-library/react'
import App from '../App'

const seed = [
  { id: '1', text: 'Saved task', done: false, created: Date.now() }
]

describe('App — загрузка из localStorage', () => {
  it('читает сохранённые задачи при монтировании', () => {
    localStorage.setItem('todos_v3', JSON.stringify(seed))
    render(<App />)
    expect(screen.getByText('Saved task')).toBeInTheDocument()
  })
})
