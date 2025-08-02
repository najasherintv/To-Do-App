import React,{useState} from 'react'
import './App.css';

function App(){
  const [task,setTask] = useState('');
  const [tasks,setTasks] = useState([]);

  const handleAddTask = ()=>{
    if(task.trim()){
      setTasks([...tasks, task]);
      setTask('');
    }
  }
  const handleDelete =(index)=>{

    const newTasks = tasks.toSpliced(index,1);
    setTasks(newTasks)
  }
  return(
    <div className='todo-container'>
      <h1>To-Do-List</h1>
      <div className='input-section'>
        <input type="text" placeholder='Enter a task...' 
        value={task}
        onChange={(e)=> setTask(e.target.value)}/>
        <button onClick={handleAddTask}>add task</button>
      </div>
      <ul>
        {tasks.map((item, index)=>(
          <li key={index}>
            {item}
            <button onClick={()=> handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App


