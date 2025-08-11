import { useState } from 'react'
import AddTodos from './components/AddTodos'
import Todos from './components/todos'
import './App.css'

function App() {
  

  return (
    <>
      <h1>Playing with Redux Toolkit </h1>
      <AddTodos/>
      <Todos/>

    </>
  )
}

export default App
