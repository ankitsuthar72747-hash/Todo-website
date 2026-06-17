import React, { useEffect,useRef } from "react";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useState } from "react";

const About = () => {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [editId, setEditId] = useState(null)
  const [showfinished, setshowfinished] = useState(true)
  const isInitial = useRef(true)
  const saveToLs = (params) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  
  useEffect(() => {
     console.log("Loading from localStorage...")
    let todoString = localStorage.getItem("todos")
     console.log("todoString:", todoString)
    if(todoString){
      
      let todos = JSON.parse(localStorage.getItem("todos"))
      console.log("Loaded todos:", todos)
      setTodos(todos)
    }
  }, [])
  
   useEffect(() => {
     if (isInitial.current) {
      isInitial.current = false
      return
    }
    localStorage.setItem("todos", JSON.stringify(todos))
     console.log("Saving to localStorage:", todos)
  }, [todos])

  const togglefinished = (e) => {
    setshowfinished(!showfinished)
  }
  
  const handleEdit = (e,id) => {
    let t = todos.filter(i=>i.id===id)
    setTodo(t[0].todo)
    setEditId(id)
   
  }
  const handleDelete = (e, id) => {  
   if (window.confirm("Are you sure you want to delete this todo?")) {
    let newTodos = todos.filter(item => item.id !== id)
    setTodos(newTodos)
    
  }

    
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }
  const handleCheckbox = (e)=> {
      let id = Number(e.target.name);
      let index = todos.findIndex(item=>{
        return item.id === id;
      })
      let newTodos = [...todos];
      newTodos[index].isCompleted = !newTodos[index].isCompleted
      setTodos(newTodos)
    
  }
  const handleAdd = () => {
    if(editId){

      setTodos(todos.map(item=>
        item.id === editId?{...item,todo}:item
      ))
      setEditId(null)
    }else{

      setTodos([...todos, {id: Date.now(), todo, isCompleted:false}])
    }
    setTodo("")
    
  }
  return (
    <div className="bg-[#F8F9FB] md:w-full w-95 md:ml-0 ml-4 h-250 rounded-2xl md:mt-4 mt-2 ">
      <div className="md:container bg-[#FFFFFF] rounded-2xl h-80 flex justify-center items-center relative border-[0.1px] border-[#6B7280]">
        <div className="md:w-250 w-86">
          <h1 className="font-bold md:text-3xl text-xl md:justify-normal md:ml-16 md:mr-0 mr-2 flex justify-center mb-4">
            Add Your Todo
          </h1>
          <div className=" relative overflow-hidden ml-4 md:w-170 w-78 md:justify-normal flex justify-center">

            <input
              onChange={handleChange}
              value={todo}
              type="text"
              className= " bg-[#5B7FFF]/18 font-semibold border-[#9CA3AF]/40 border-2 md:w-160 w-90 md:h-14 h-11 text-sm md:text-lg md:pl-6 pl-4  rounded-4xl md:mx-10"
              placeholder="Enter Your Task"
            />
            {/* Add button */}
            <button onClick={handleAdd} disabled={todo.length<3} className="absolute md:right-12 bg-[#5B7FFF] rounded-xl md:mr-2 mt-1.5 md:op-2 md:font-bold font-semibold text-white md:px-6 px-3 py-1 md:py-2 hover:bg-[#466dfc] right-3">
              <span className="drop-shadow-black md:text-xl text-sm drop-shadow-xl/30">
                Add
              </span>
            </button>

          </div>
        </div>
      </div>
      <div className="finished flex items-center  md:ml-68 ml-4 mt-8 md:text-xl text-lg  font-semibold">
          <input type="checkbox" onChange={togglefinished} checked={showfinished} className="w-4 h-4 mr-2" />Show Finished
      </div>
      <div className="md:w-90 w-full flex items-center md:ml-62 mt-8">
        <div className="">
          <h1 className="font-bold md:text-3xl text-2xl ml-4 mb-4">
            Your Todo
          </h1>
        </div>
      </div>
      {todos.length===0 &&   <div className="flex justify-center md:mr-117 font-semibold md:text-xl text-lg">No Todos Add Todo To see Your Todo</div>}
      {todos.map(item => {
        return (showfinished || !item.isCompleted) && <div key={item.id} className="md:border-b-2 border-b-[0.9px] border-[#a7a7a7]/30 your flex justify-center items-center md:pl-0 pl-4 md:pr-20">
          <input name={item.id} onChange={handleCheckbox} className="cursor-pointer w-4 h-4 mt-1" type="checkbox" checked={item.isCompleted} id=""/>
          <div className="flex w-full md:w-4xl md:justify-between gap-2 md:gap-0 my-3 p-2 items-center">
          

            <div className={`font-semibold md:text-2xl text-sm w-16 wrap-break-word min-w-0 flex-1 mr-4 ${item.isCompleted ? "line-through" : ""}`}>{item.todo}</div>
            <div className="buttons flex md:gap-4 gap-2 shrink-0 ml-2 md:mr-4">
              {/* edit button */}
              <button onClick={(e)=>{handleEdit(e,item.id)}} className=" bg-[#5B7FFF] rounded-xl top-2 font-bold text-white  md:px-5 md:py-3 px-3 py-2 hover:bg-[#466dfc]">
                <span className="drop-shadow-black drop-shadow-xl/30">
                  <FaRegEdit />
                </span>
              </button>
              {/* delete button */}
              <button onClick={(e)=>{handleDelete(e,item.id)}} className=" bg-[#5B7FFF] rounded-xl top-2 font-bold text-white md:px-5 md:py-3 px-3 py-2">
                <span className="drop-shadow-black drop-shadow-xl/30 hover:bg-[#466dfc]">
                <MdDelete />
                </span>
              </button>
            </div>
        
          </div>

        </div>
      })}
    </div>
  );
};

export default About;
