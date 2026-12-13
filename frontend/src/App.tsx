import { useEffect, useState } from 'react'
import './App.css'
import Form from './form/Form';
import List from './list/List';

function App() {
  const [health, setHealth] = useState<{ status: string; db?: string; error?: string } | null>(null)

  useEffect(() => {
    fetch('/health')
      .then((r) => r.json())
      .then(setHealth)
      .catch((err) => setHealth({ status: 'error', error: err.message }))
  }, [])

  return (
    <div className="app">
      <h1>Job Tracker</h1>
      <div className="status">
        <strong>Backend:</strong> {health?.status || 'checking…'}
        {' | '}
        <strong>DB:</strong> {health?.db || 'unknown'}
      </div>
      <Form />
      <List />
    </div>
  )
}

export default App
