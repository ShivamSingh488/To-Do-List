function ToDoItems({toDoList,setToDoList}) {
    
   function deleteItem(index){
    setToDoList(toDoList.filter((item,i)=>i!=index))
   }
  return <>
    {
       toDoList.map((item,index)=>{
             return <div key={item} className="w-[685px] border border-brown rounded p-2  flex justify-center items-center mt-7 ">
             <span className=" break-words w-[400px] p-2">{ item.todo}</span>
             <span className="w-[175px]  mr-4  p-2">{item.date}</span>
             <span className="w-[70.5px] border border-brown  py-2 bg-red-500 rounded flex justify-center items-center pointer" onClick={()=>deleteItem(index)} >Delete</span>
        </div>
       })
    }
  </>
}
export default ToDoItems
