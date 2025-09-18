import { useState } from 'react'
import Header from './components/Layout/Header'
// import { Footer } from './components/Footer'
import './App.css'
import MainContent from './components/Layout/MainContent'
import Footer from './components/Layout/Footer'
import ConditionalRender from './components/ConditionalRender'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <MainContent />
      <Footer />
    </>

  )
}

export default App
