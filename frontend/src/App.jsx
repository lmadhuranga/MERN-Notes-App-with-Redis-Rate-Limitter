// import './App.css'
import { CreatePage } from './pages/CreatePage'
import { HomePage } from './pages/Homepage'
import { DetailsPage } from './pages/NoteDetailsPage'
import { Routes, Route } from 'react-router'

function App() {
  return (
    <>
      <h1>App</h1>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/create' element={<CreatePage />} />
        <Route path='/note/:id' element={<DetailsPage />} />
      </Routes>
    </>
  )
}

export default App
