import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EmployeeList from './components/EmployeeList'

function App() {


  return (
    <>
      <div>
        <h1 className="text-center text-primary">Employee CRUD</h1>
        <EmployeeList />
      </div>
    </>
  )
}

export default App
