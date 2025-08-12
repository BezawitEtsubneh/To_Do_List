
import './App.css'
import {FaPen,FaClipboardList} from 'react-icons/fa'
import Todolist from './components/Todolist'
function App() {
 
  return (
    <div className="App">
      <div >
        <FaPen/>
        <h2>What To Do</h2>
         <FaClipboardList/>    
         </div>
         <Todolist/>
         
    </div>
  )
}

export default App
