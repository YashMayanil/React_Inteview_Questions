import React from 'react'
import { useState } from 'react';
const App = () => {
  const [isToggel,setIsToggel] = useState(false);

  function handleToggel(){
    setIsToggel(!isToggel)
  }
  return (
    <div>
      <label >
        <input type="checkbox" name="" id="" onChange={handleToggel}/>
      </label>
      <p>{isToggel?"ON":"OFF"}</p>
    </div>
  )
}

export default App
