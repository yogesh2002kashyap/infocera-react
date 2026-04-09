import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Cursor from './components/Cursor'
import ParticleCanvas from './components/ParticleCanvas'
import BlobBackground from './components/BlobBackground'

export default function App() {
  return (
    <>
      <Cursor />
      <ParticleCanvas />
      <BlobBackground />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  )
}
