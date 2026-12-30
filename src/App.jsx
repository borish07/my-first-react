import { useState, useEffect } from 'react'
import TodoItem from './TodoItem'
import './App.css'

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('reactTasks')
    return saved ? JSON.parse(saved) : []
  })
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem('reactTasks', JSON.stringify(tasks))
  }, [tasks])

  function addTask() {
    if (input.trim() === '') return
    setTasks([...tasks, { id: Date.now(), text: input.trim(), done: false }])
    setInput('')
  }

  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    )
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // Derived state: calculated automatically from `tasks` and `filter`
  const remainingCount = tasks.filter((task) => !task.done).length
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done
    if (filter === 'completed') return task.done
    return true
  })

  return (
    <div style={{ maxWidth: '420px', margin: '60px auto', fontFamily: 'Arial' }}>
      <h1>React To-Do List</h1>
      <p style={{ color: '#94a3b8', marginBottom: '16px' }}>
        {remainingCount} {remainingCount === 1 ? 'task' : 'tasks'} remaining
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..."
          style={{ flex: 1, padding: '10px', fontSize: '15px' }}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* Filter buttons */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {['all', 'active', 'completed'].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              textTransform: 'capitalize',
              backgroundColor: filter === type ? '#38bdf8' : '#1e293b',
              color: filter === type ? '#0f172a' : '#f8fafc',
            }}
          >
            {type}
          </button>
        ))}
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {visibleTasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            onToggle={() => toggleTask(task.id)}
            onDelete={() => deleteTask(task.id)}
          />
        ))}
      </ul>
    </div>
  )
}

export default App