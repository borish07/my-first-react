function TodoItem({ task, onToggle, onDelete }) {
  return (
    <li
      onClick={onToggle}
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px',
        marginBottom: '8px',
        border: '1px solid #ddd',
        borderRadius: '6px',
        cursor: 'pointer',
        textDecoration: task.done ? 'line-through' : 'none',
        color: task.done ? '#888' : '#000',
      }}
    >
      <span>{task.text}</span>
      <button
        onClick={(e) => {
          e.stopPropagation()
          onDelete()
        }}
        style={{ backgroundColor: '#ef4444', color: 'white' }}
      >
        Delete
      </button>
    </li>
  )
}

export default TodoItem