import React, { Dispatch, SetStateAction, useState } from 'react';
import TodoServices from '../TodoServices';
import TodoTypes from '../Todo';
import '../CSS/todoform.css'
interface PropTypes {
    setTodos: Dispatch<SetStateAction<TodoTypes[]>>;
}

const TodoForm: React.FC<PropTypes> = ({ setTodos }) => {
    const [newTodoText, setNewTodoText] = useState<string>("");

    const handleAddTodo = () => {
        if (newTodoText.trim() !== "") {
            const newTodo = TodoServices.addToDo(newTodoText);
            setTodos((prevTodo) => [...prevTodo, newTodo]);
            setNewTodoText("");
        }
    };

    return (
        <div>
            <input 
                type="text" 
                value={newTodoText} 
                onChange={(e) => setNewTodoText(e.target.value)}
                placeholder="Add a new todo..."
            />
            <button onClick={handleAddTodo}>Add Todo</button>
        </div>
    );
};

export default TodoForm;