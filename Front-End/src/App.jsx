import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const URL = 'http://localhost:8000/api'

export default function App() {
  const [list, setList] = useState([]), [txt, setTxt] = useState('')

  const fetch = () => axios.get(`${URL}/feedbackget`).then(r => setList(r.data.getfeedback || []))

  useEffect(() => { fetch() }, [])

  const send = (e) => {
    e.preventDefault()
    axios.post(`${URL}/feedbackpost`, { input: txt }).then(() => { setTxt(''); fetch() })
  }

  return (
    <div className="app-container">
      <div className="glass-card">
        <h1 className="title-gradient">Feedback</h1>
        <form onSubmit={send} className="input-group">
          <input value={txt} onChange={e => setTxt(e.target.value)} placeholder="Type here..." />
          <button className="submit-btn">Send</button>
        </form>
      </div>

      <div className="feedback-list">
        {list.map((m, i) => (
          <div key={i} className="feedback-item">{m.input}</div>
        ))}
      </div>
    </div>
  )
}
