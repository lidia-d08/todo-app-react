 import{useState,useEffect} from "react";
 import"../App.css";
 function ToDo(){
            const[task,setTask] = useState("");
            const[tasks,setTasks] = useState(()=>{
        const savedTasks = localStorage.getItem("task");
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
            const[filter,setFilter] = useState("All");  
            const [editingIndex,setEditingIndex]=useState(-1);
            const [editingText,setEditingText]=useState("");
            useEffect(()=>{
                localStorage.setItem("task",JSON.stringify(tasks));
            },[tasks]);

            
            function AddTask(){
                if(task === ""){
                    return;

                }else{
                setTasks([
                    ...tasks,
                    {
                        text:task,
                        completed:false
                    }
                ]);
                setTask("");
                }
            }

            function DeleteTask(indexToDelete){
                setTasks(
                    tasks.filter(
                        (item,index) => 
                    index !==indexToDelete
                )
                );
            }

            function toggleComplete(index){
                const newTasks=tasks.map((item,i)=>{
                    if(i===index){
                        return{
                            ...item,
                            completed:!item.completed
                        };
                    }
                    return item;
                });
                setTasks(newTasks);
            }

            function saveEdit(){
                const newTask=tasks.map((item,index)=>{
                    if(index===editingIndex){
                        return{
                            ...item,
                            text:editingText
                        };
                    }
                    return item;
                });
                setTasks(newTask);
                setEditingIndex(-1);
                setEditingText("");
            }

    
            const filteredTasks=
            tasks.filter((item)=>{
                if(filter==="All")return true;
                if(filter==="Active")return !item.completed;
                if(filter==="completed")return item.completed;
            });
            return (
                <div className="container" >
                    <h1>📝 My Todo List</h1>
         <div className="input-box">
            <input
            value={task}
            onChange = {(event) =>
                setTask(event.target.value)
            }
            />
            <button onClick = {AddTask}>
                 Add
            </button>
        </div>

        <div className="filter">
            <button onClick={()=>setFilter("All")}>All</button>
            <button onClick={()=>setFilter("Active")}>Active</button>
            <button onClick={()=>setFilter("completed")}>completed</button>
        </div>
            {
                filteredTasks.map((item,index) =>(
                    <div className="task-card" key = {index}>
                        
                        {editingIndex===index?(
                            <>
                            <input
                            value={editingText}
                            onChange={(e)=>setEditingText(e.target.value)}
                            />
                            <button onClick={saveEdit}>Save</button>
                            </>
                        ):(
                            <p  style={{
                        textDecoration:item.completed ? "line-through" : "none"
                       }}> {item.text}</p>
                        )
                           
                        }
                       <button 
                          onClick={()=>{
                            setEditingIndex(index);
                            setEditingText(item.text);
                          }}
                        >
                           Edit
                        </button>
                       <button onClick={()=>toggleComplete(index)}>complete</button>
                        <button onClick={ ()=>
                        DeleteTask(index)}>Delete</button>
                        
                        </div>
                ))
            }
           
            </div>
            );
        
        }
        export default ToDo;
