import React, { useState } from 'react'
import "./App.css"
const App = () => {

  const [data,setData]=useState('');
  const [submitted,setSubmitted] = useState('');

  function handleSubmit(){
    setSubmitted(data); // copying data...
  }

  return (
    <div>
      <input type="text" value={data} onChange={(e)=>setData(e.target.value)}/>
      <button onClick={handleSubmit}>Submit</button>

      <p>User Input:{submitted}</p>
    </div>
  )
}

export default App
