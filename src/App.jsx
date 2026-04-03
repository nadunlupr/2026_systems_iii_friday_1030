import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GroupCard from './groups/group-card'
import { Link } from 'react-router';

function App() {
  const initialState = {
    searchText: '',
    selectedGroup: undefined
  }

  const [state, setState] = useState(initialState);

  const groupList = [{ id: 1, name: "Best Group" },
  { id: 2, name: "Stupid Group" },
  { id: 3, name: "Normal Group" },
  { id: 4, name: "Most Stupid Group" },
  { id: 5, name: "Biggest Grouop" }];

  return (
    <>
      <input type='text'
        onChange={({ target: { value } }) => setState({ ...state, searchText: value })} />
      <Link to="/counter">Go to counter</Link>
      <br/>
      <Link to="/use-effect-demo">Go to useEffect demo</Link>
      <br/>
      {
        groupList.map(({name, id}) => {
          // return group.includes(state.searchText) ?
          //   <GroupCard name={group} /> :
          //   undefined
          return name.includes(state.searchText) &&
            <GroupCard
              key={id}
              name={name}
              id={id}
              onCardClick={(id) => setState({ ...state, selectedGroup: id })}
              isSelected={state.selectedGroup === id} />
        })
      }
    </>
  )
}

export default App
