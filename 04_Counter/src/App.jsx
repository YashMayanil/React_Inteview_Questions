import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'

const App = () => {
  const [timer,setTimer]= useState(3);

    useEffect(() => {
    if (timer === 0) return
    const id = setInterval(() => {
      setTimer(prev => prev - 1)
    }, 1000)
    return () => clearInterval(id)
  }, [timer])
  
  return (
    <div>
      <p>Timer :{timer}</p>
    </div>
  )
}

export default App
