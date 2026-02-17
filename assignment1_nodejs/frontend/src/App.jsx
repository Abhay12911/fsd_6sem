import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'

function App() {
  return (
    <Router>
      <nav style={{ display: 'flex', gap: '16px', padding: '16px', background: '#1a1a2e' }}>
        <Link to="/">
          <button>Home</button>
        </Link>
        <Link to="/work">
          <button>Work</button>
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
      </Routes>
    </Router>
  )
}

export default App
