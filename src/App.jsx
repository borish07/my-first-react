import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import TodoItem from './TodoItem'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  // 1. Fetch tasks from Supabase when the app first opens
  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    setLoading(true)
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: true })

    if (!error && data) {
      setTasks(data)
    }
    setLoading(false)
  }

  // 2. Insert a new task into Supabase
  async function addTask() {
    if (input.trim() === '') return
    const text = input.trim()
    setInput('')

    const { data, error } = await supabase
      .from('todos')
      .insert([{ text, done: false }])
      .select()

    if (!error && data) {
      setTasks([...tasks, data[0]])
    }
  }

  // 3. Toggle `done` status in Supabase
  async function toggleTask(id, currentDone) {
    const { error } = await supabase
      .from('todos')
      .update({ done: !currentDone })
      .eq('id', id)

    if (!error) {
      setTasks(
        tasks.map((task) =>
          task.id === id ? { ...task, done: !currentDone } : task
        )
      )
    }
  }

  // 4. Delete task from Supabase
  async function deleteTask(id) {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id)

    if (!error) {
      setTasks(tasks.filter((task) => task.id !== id))
    }
  }

  const remainingCount = tasks.filter((task) => !task.done).length
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.done
    if (filter === 'completed') return task.done
    return true
  })

  return (
    <div style={{ maxWidth: '420px', margin: '60px auto', fontFamily: 'Arial' }}>
      <h1>Cloud To-Do List ☁️</h1>
      <p style={{ color: '#94a3b8', marginBottom: '16px' }}>
        {remainingCount} {remainingCount === 1 ? 'task' : 'tasks'} remaining
      </p>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a cloud-synced task..."
          style={{ flex: 1, padding: '10px', fontSize: '15px' }}
        />
        <button onClick={addTask}>Add</button>
      </div>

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

      {loading ? (
        <p>Loading cloud tasks...</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {visibleTasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={() => toggleTask(task.id, task.done)}
              onDelete={() => deleteTask(task.id)}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
