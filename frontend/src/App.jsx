// import './App.css'
import { Routes, Route } from 'react-router'
import { CreatePage } from './pages/CreatePage'
import { HomePage } from './pages/HomePage'
import { NoteDetailsPage } from './pages/NoteDetailsPage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'
import { ProtectedRoute } from './components/auth/ProtectedRoute'

function App() {
  return (
    <div className='App relative h-full w-full'>
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background: radial-gradient(1258_125%_at_50%_10%, #000_60%, #00FF9D40_100%) ]" />
      <Routes>
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
        <Route path='/' element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
        <Route path='/create' element={<ProtectedRoute><CreatePage /></ProtectedRoute>} />
        <Route path='/note/:id' element={<ProtectedRoute><NoteDetailsPage /></ProtectedRoute>} />
      </Routes>
    </div>
  )
}

export default App
