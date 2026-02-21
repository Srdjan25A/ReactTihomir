import { useEffect, useState } from "react";
import { IoTrashBinSharp } from "react-icons/io5";


function TodoListComponent({todoItems, setTodoItems}){
    
    
    function removeTodo(id){
        
        let removeTodo = todoItems.filter((todo) => todo.id !== id)
       
        setTodoItems(removeTodo)
    }
    return(
        <div className="container mx-auto flex flex-col gap-[20px] items-center justify-center mt-[50px]">
            {todoItems.length > 0 ? todoItems.map((todo) =>{
                    return <div key={todo.id} className="flex items-center justify-between bg-slate-300 w-[50%] p-[15px] rounded-lg">
                        <h2>{todo.title}</h2>
                        <IoTrashBinSharp 
                            size={32} 
                            color='red' 
                            className="cursor-pointer hover:scale-105"
                            onClick={()=>{removeTodo(todo.id)}}
                            />
                    </div>
                }) :<h2>Hej nemas TASK TODAY!</h2>
            }
        </div>
    );
}
export default TodoListComponent;