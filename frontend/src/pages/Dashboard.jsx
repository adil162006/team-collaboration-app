import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/client.js'

export default function Dashboard() {
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const load = async () => {
    const { data } = await api.get('/api/projects')
    setProjects(data)
  }

  useEffect(() => { load() }, [])

  const create = async (e) => {
    e.preventDefault()
    await api.post('/api/projects', { name, description })
    setName(''); setDescription('');
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <h2 className="font-semibold mb-2">Create Project</h2>
        <form className="flex gap-2" onSubmit={create}>
          <input className="input" placeholder="Project name" value={name} onChange={e => setName(e.target.value)} />
          <input className="input" placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
          <button className="btn" type="submit">Add</button>
        </form>
      </div>

      <div className="card">
        <h2 className="font-semibold mb-3">My Projects</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {projects.map(p => (
            <Link key={p._id} to={`/projects/${p._id}`} className="border rounded p-3 hover:bg-gray-50">
              <div className="font-medium">{p.name}</div>
              {p.description && <div className="text-sm text-gray-600">{p.description}</div>}
            </Link>
          ))}
          {projects.length === 0 && <p className="text-sm text-gray-600">No projects yet.</p>}
        </div>
      </div>
    </div>
  )
}

