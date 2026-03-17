import { useEffect, useState } from 'react'
import './App.css'
import Heading from './components/Heading'
import ToDoInput from './components/ToDoInput'
import ToDoItems from './components/ToDoItems'
import Container from './components/Container'
function App() {
  const [toDoList, setToDoList] = useState(()=>{
    let save=localStorage.getItem("todos");
    return save?JSON.parse(save):[];
  });
useEffect(()=>{
   localStorage.setItem("todos",JSON.stringify(toDoList));
},[toDoList])
  return (
   < Container> 
       <div className='sticky top-0 z-10  rounded bg-blue-400'>
      <Heading/>
      <ToDoInput toDoList={toDoList} setToDoList={setToDoList}/>
     </div>
      <ToDoItems toDoList={toDoList} setToDoList={setToDoList}/>
    
    </Container>
    
  )
}
export default App
