import React, { useState } from 'react'
import "./App.css"

const App = () => {

  const [todos,setTodos] = useState(["Doing work","Dsa questions","handling errors"])
  const [input,setInput] = useState('');

  function handleInput(e){
    setInput(e.target.value);
  }

  function handleAdd(){
    if(input === "") return 
    setTodos([...todos,input]);
    setInput('')
  }

  function updateTodo(i){
    
  }

  function deleteTodo(i){
    const newTodo = todos.filter((_,el)=>{
      return el!==i;
    })

    setTodos(newTodo)
  }

  return (
    <div>
      
      <input type="text" value={input} placeholder='enter your task here' onChange={handleInput} required />
      <div> 
        <button onClick={handleAdd}>Add Task</button>
      </div>
     {todos.map((el,index)=>(
       <ul key={index}>
        <li>{el} <button onClick={()=>updateTodo(index)}>Update task</button> <button onClick={()=>deleteTodo(index)}>Delete task</button> </li>
       </ul>
     ))}
    </div>
  )
}

export default App
