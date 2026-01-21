import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ProfileCard from './ProfileCard.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ProfileCard name = "Xyz abc"  role = "Developer"/>
    </>
  )
}

export default App
