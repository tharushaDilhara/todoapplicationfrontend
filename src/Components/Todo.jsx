import axios from 'axios';
import React, { useEffect, useState } from 'react'

const Todo = () => {
    
    const[currentToDo,setcurrentToDo]=useState("");
    const[todos,setTodos] =useState([])
    const[itemToBeUpdatedID,setItemToBeUpdatedID] = useState("");

    const handleOnchange=(e)=>{
        setcurrentToDo(e.target.value)
        console.log(currentToDo);
        
    }
    
    const handleSubmit=()=>{
        if (currentToDo.trim()=="") {
            alert("no data")
            return;
        }
        setTodos(prevTodos=>[...prevTodos,currentToDo]);
        postRequest()
        clearinput()
    }

    const clearinput=()=>{
        setcurrentToDo("");
    }

    const postRequest=()=>{
        axios.post("http://localhost:8081/api/v1/todoapp",{todoname:currentToDo})
        .then((res)=>{
            console.log(res.data);
            
        }).catch((e)=>{
            console.log(e);
            
        })
    }

    const deleteTodo=(id)=>{
        axios.delete(`http://localhost:8081/api/v1/todoapp/deleted/${id}`)
        .then(()=>{
            console.log("deleted");
            console.log(id);
        }).catch((e)=>{
            console.log(e);
            
        })
        
        
    }

    const editTodo=(id)=>{
        console.log(id);

       const seletedTodo = todos.filter((todo)=>id==todo.id);
       console.log(seletedTodo);
       
       setTodos(todos.filter((t)=>t.id!==id));
       
       setcurrentToDo(seletedTodo[0].todoname);
       // setcurrentToDo(selectedTodo[0])
        
       setItemToBeUpdatedID(id)
        
        //console.log(selectedTodo);
        
        
    }

    const update=()=>{
        axios.patch(`http://localhost:8081/api/v1/todoapp/${itemToBeUpdatedID}`,{currentToDo})
        .then(()=>{
            console.log("updated");
            setItemToBeUpdatedID("")
        }).catch((e)=>{
            console.log(e);
            
        })
    }

    useEffect(()=>{
           
            axios.get("http://localhost:8081/api/v1/todoapp")
                .then((res)=>{
                    setTodos(res.data)
                    
                    
                }).catch((error)=>{
                    console.log(error);
                    
                })    
        
        
    },[handleSubmit])
    
  return (
    <div className='w-full h-[100vh] flex flex-col items-center justify-center gap-3.5 bg-gray-700'>
      <div>
         <h1 className='font-bold text-4xl text-emerald-400'>To-Do Application</h1>
      </div>
      <div className='flex gap-[10px] my-[15px]'>
        <input type="text" placeholder='enter your task here....' className='border-2-white w-[350px] bg-gray-400 px-2 rounded hover:bg-gray-300' value={currentToDo} name="" id="" onChange={handleOnchange}/>
        <div className="flex gap-[15px]">
            <button className="w-[90px] h-[25px] rounded bg-green-500 hover:bg-green-600 p-[2px]  text-zinc-100 font-bold" onClick={handleSubmit}>Submit</button>
            <button className="w-[90px] h-[25px] rounded bg-yellow-500 hover:bg-yellow-600 p-[2px] text-zinc-100 font-bold" onClick={update}>Update</button>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center text-zinc-300 gap-[15px] w-[600px] h-[300px] overflow-auto bg-sky-700">
        {todos.map((todo,index)=>{
           return <li className='flex justify-between rounded w-[80%] items-center text-[16px] text-center p-1 my-1 cursor-pointer  list-none h-[40px] hover:bg-indigo-600' key={index}>{todo.todoname}
           <div className="flex gap-[15px] justify-between">
           <button className='bg-yellow-600 w-[70px] h-[25px] rounded text-zinc-300 font-bold hover:bg-yellow-800' onClick={()=>editTodo(todo.id)}>Edit</button>
           <button className='bg-red-600 w-[70px] h-[25px] rounded text-zinc-300 font-bold hover:bg-red-800' onClick={()=>deleteTodo(todo.id)}>Delete</button>
           </div>
           </li>
        })}
      </div>
    </div>
  )
}

export default Todo
