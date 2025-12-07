// import './App.css'
import { CreatePage } from './pages/CreatePage'
import { HomePage } from './pages/Homepage'
import { NoteDetailsPage } from './pages/NoteDetailsPage'
import { Routes, Route } from 'react-router'

function App() {
  return (
    <div className='App relative h-full w-full'>
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background: radial-gradient(1258_125%_at_50%_10%, #000_60%, #00FF9D40_100%) ]" />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/create' element={<CreatePage />} />
        <Route path='/note/:id' element={<NoteDetailsPage />} />
      </Routes>
    </div>
  )
}

export default App
