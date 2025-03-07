import { useState } from "react"

import './App.css'
import Header from './components/Header'
import Tasks from './components/Tasks'

function App() {
  const [tasks, settasks] = useState([
    {
        id: 1,
        text: "wake up",
        date: "20/01/2025",
        remainder: true
    },
    {
        id: 2,
        text: "code",
        date: "20/01/2025",
        remainder: true
    },
    {
        id: 3,
        text: "Eat  Sleep",
        date: "20/01/2025",
        remainder: true
    },
])
  
  return (
    <div className='container' >
      <Header/>
      <Tasks tasks={tasks} />
    </div>
  )
}

export default App

