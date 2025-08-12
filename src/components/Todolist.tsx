import React, { useState } from 'react'
import TodoTypes from '../Todo'
import TodoServices from '../TodoServices'
import {FaCheck,FaEdit} from 'react-icons/fa'
import {GiCancel} from 'react-icons/gi'
import {RiDeleteBin5Fill} from 'react-icons/ri'
import Todoform from './Todoform'
import '../CSS/todolist.css'
function Todolist() {
    const [todos,setTodos]=useState<TodoTypes[]>(TodoServices.getTodos());
    const [editingToDoid,setEditingToDoid]=useState<number|null>(null);
    const [editedText,setEditedText]=useState<string>("")

    //function for handlin edit action 
    const handleStart=(id:number,text:string)=>{
        setEditingToDoid(id);
        setEditedText(text);
    }
    const handleeditcancel=()=>{
        setEditingToDoid(null);
        setEditedText("");
    }
    const handleeditsave=(id:number)=>{
        if(editedText.trim()!==""){
            const updatetodo=TodoServices.updateTodos(
                {
                    id,
                    text:editedText,
                    completed:false
                }
            )
            setTodos((prevtodos)=>prevtodos.map((todo)=>(todo.id===id?updatetodo:todo)));
            setEditingToDoid(null);
            setEditedText("");

        }

    }
    //function to delete to do
    const handledeletetodos=(id:number)=>{
        TodoServices.deleteTodos(id);
        setTodos((prevtodos)=>prevtodos.filter((todo)=>(todo.id!==id)))
    }
  return (<div>
    <Todoform setTodos={setTodos}/>
    
{todos.map((todo)=>
(<div className='items' key={todo.id}>
{editingToDoid===todo.id?(<div className='editdtext'>
    <input type='text' value={editedText} onChange={(e)=>setEditedText(e.target.value)}
    autoFocus={true}/>
    <button onClick={()=>handleeditsave(todo.id)}>
        <FaCheck/>
    </button>
    <button className="cancelbtn" onClick={()=>handleeditcancel()}>
        <GiCancel/>
    </button>
    
</div>
):(<div className='editbtn'>
    <span >{todo.text}</span>
    <button onClick={()=>handleStart(todo.id,todo.text)}><FaEdit/></button>
</div>)}
<button onClick={()=>handledeletetodos(todo.id)}><RiDeleteBin5Fill/></button>
</div>))}
    </div>
  )
}

export default Todolist