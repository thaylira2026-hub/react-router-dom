import { BrowserRouter, Route, Routes } from "react-router-dom"
import './App.css'
import AboutPage from './pages/About/About'
import HomePage from './pages/Home/Home'
import NotFoundPage from './pages/NotFound/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/sobre" element={<AboutPage />} />
        <Route path="/about" element={<AboutPage />} />

        
        <Route path="/user/:id" element={<HomePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App