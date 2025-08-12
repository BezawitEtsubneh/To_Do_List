import TodoTypes from './Todo'

const LOCAL_STORAGE_KEY='todos'
const TodoServices={
//Get Todos
getTodos:():TodoTypes[]=>{
const todostr= localStorage.getItem(LOCAL_STORAGE_KEY);
return todostr?JSON.parse(todostr):[];

},
//Adding todos
addToDo: (text: string): TodoTypes => {
    const todos = TodoServices.getTodos();
    const newTodo: TodoTypes = {
        id: todos.length + 1,
        text,
        completed: false
    };
    const updatedTodos = [...todos, newTodo]; // Fixed: Properly spread the existing array and add new item
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedTodos));
    return newTodo;
},
//update todos
updateTodos:(todo:TodoTypes):TodoTypes=>{
    const todos=TodoServices.getTodos();
    const updateTodos=todos.map((t)=>(t.id===todo.id?todo:t))
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos));
    return todo;
},
deleteTodos:(id:number):void=>{
     const todos=TodoServices.getTodos();
     const updateTodos=todos.filter((todo)=>(todo.id!==id));
     localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updateTodos));
}
}
export default TodoServices; 