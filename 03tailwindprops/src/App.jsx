import { useState } from "react";
import Card from './components/Card'

function App() {
  const [count,setCount] = useState(0)
  let myobj = {
    name : "hitesh",
    age:21
  }

  let newarr = [1,2,3]
  return (
    <>
    <h1 className="text-3xl font-bold text-blue-600">
      Hello Tailwind CSS!
    </h1>
    <Card channel="chaiorcode" someobj = {myobj} />
    <Card />
    </>
  )
}


C:\Program Files\Git

export default App;