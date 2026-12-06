import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

/*
  problem : UI updation
  solution: react decides whether updation is done and at how many places, if we change one variable , changes is  visible in related variable places
*/


function App() {

  return (
    <>
      <h1>Chai aur codeee</h1>
      <h2>counter value: 5</h2>

      <button>Add value</button>
      <br />
      <button>remove value</button>
    </>
  )
}

export default App
