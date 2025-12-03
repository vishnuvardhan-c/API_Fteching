import { useState } from 'react'
import './App.css'
import Posts from './Posts'
import Dummypost from './dummypost'
import Albums from './Albums'
import Photos from './Photos'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Posts/> */}
      {/* <Dummypost/> */}
      {/* <Albums/> */}
      <Photos/>
    </>
  )
}

export default App
