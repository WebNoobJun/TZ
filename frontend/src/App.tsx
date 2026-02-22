import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import AuthModal from './components/authModal/AuthModal'
import Dashboard from './components/dashboard/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthModal />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
