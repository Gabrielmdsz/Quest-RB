import { useState } from 'react'
import './App.css'
import UpperColoring from './components/upper-color'
import Button from './components/button'

function App() {
  return (
    <>
    <UpperColoring label='isso tem que esta maiusculo' color="blue" />
    <Button label="stay alert" />
    </>
  )
}

export default App
