import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/client.js'
import TaskCard from '../components/TaskCard.jsx'
import { useSocket } from '../context/SocketContext.jsx'

export default function ProjectPage() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [deadline, setDeadline] = useState('')
  const { socket } = useSocket()

  useEffect(() => {
    const init = async () => {
      const [projRes, tasksRes] = await Promise.all([
        api.get(`/api/projects/${id}`),
        api.get('/api/tasks', { params: { projectId: id } }),
      ])
      setProject(projRes.data)
      setTasks(tasksRes.data)
    }
    init()
  }, [id])

  // Join room for realtime updates
  useEffect(() => {
    if (!socket || !id) return
    socket.emit('joinProject', id)
    const onCreated = (t) => setTasks(prev => [t, ...prev])
    const onUpdated = (t) => setTasks(prev => prev.map(x => x._id === t._id ? t : x))
    const onDeleted = ({ id: tid }) => setTasks(prev => prev.filter(x => x._id !== tid))
    socket.on('taskCreated', onCreated)
    socket.on('taskUpdated', onUpdated)
    socket.on('taskDeleted', onDeleted)
    return () => {
      socket.emit('leaveProject', id)
      socket.off('taskCreated', onCreated)
      socket.off('taskUpdated', onUpdated)
      socket.off('taskDeleted', onDeleted)
    }
  }, [socket, id])

  const addTask = async (e) => {
    e.preventDefault()
    if (!title) return
    await api.post('/api/tasks', { project: id, title, description, deadline: deadline ? new Date(deadline) : undefined })
    setTitle(''); setDescription(''); setDeadline('')
  }

  const toggleComplete = async (task) => {
    await api.put(`/api/tasks/${task._id}`, { completed: !task.completed })
  }

  const sortedTasks = useMemo(() => tasks.sort((a,b) => Number(a.completed) - Number(b.completed)), [tasks])

  if (!project) return <div>Loading...</div>

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-xl font-semibold">{project.name}</h1>
        {project.description && <p className="text-gray-700">{project.description}</p>}
      </div>

      <div className="card">
        <h2 className="font-semibold mb-2">Add Task</h2>
        <form className="grid md:grid-cols-4 gap-2" onSubmit={addTask}>
          <input className="input md:col-span-1" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
          <input className="input md:col-span-1" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
          <input className="input md:col-span-1" type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
          <button className="btn md:col-span-1" type="submit">Create</button>
        </form>
      </div>

      <div className="space-y-2">
        {sortedTasks.map(t => (
          <TaskCard key={t._id} task={t} onToggleComplete={toggleComplete} />
        ))}
        {sortedTasks.length === 0 && <p className="text-sm text-gray-600">No tasks yet.</p>}
      </div>
    </div>
  )
}

