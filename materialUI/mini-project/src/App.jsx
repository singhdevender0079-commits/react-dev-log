import { useState } from 'react'
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import './App.css'

function App() {
  

  return (
    <>
   <Button variant='contained' startIcon={<DeleteIcon />}>click me</Button>
   <Button variant='contained' endIcon={<SendIcon />}>click me</Button>
    </>
  )
}

export default App
