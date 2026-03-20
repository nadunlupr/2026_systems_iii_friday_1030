import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GroupCard from './groups/group-card'
import { Link } from 'react-router';

function App() {
  const [count, setCount] = useState(0)

  const groupList = ["Best Group", "Stupid Group", "Normal Group", "Most Stupid Group", "Biggest Grouop"];

  return (
    <>
      <Link to="/counter">Go to counter</Link>
      {
        groupList.map((group) => {
          return <GroupCard name={group} />
        })
      }
    </>
  )
}

export default App
