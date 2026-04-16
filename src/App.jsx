import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Lineup from './pages/Lineup'
import Features from './pages/Features'
import Research from './pages/Research'
import Sleep from './pages/Sleep'
import History from './pages/History'
import './App.css'

function Layout({ children }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/lineup" element={<Layout><Lineup /></Layout>} />
        <Route path="/features" element={<Layout><Features /></Layout>} />
        <Route path="/research" element={<Layout><Research /></Layout>} />
        <Route path="/sleep" element={<Layout><Sleep /></Layout>} />
        <Route path="/history" element={<Layout><History /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
