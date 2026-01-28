import React, { useEffect, useState } from "react";
import "./App.css";
import "./wow.css";

const App = () => {
  const [todo, settodo] = useState([]);
  const [newTitle, setnewTitle] = useState("");
  const [newDescription, setnewDescription] = useState("");
  const [completeScreen, setCompleteScreen] = useState(false);

  // ad item on todod
  const play = () => {
    const newTodo = {
      title: newTitle,
      description: newDescription,
    };
    const updateTodo = [...todo];
    updateTodo.push(newTodo);
    settodo(updateTodo);
    localStorage.setItem('todo', JSON.stringify(updateTodo));
  };


  // use effecto useEffect
  useEffect(
    ()=>{
        const gettodo = JSON.parse(localStorage.getItem('todo'));
        settodo(gettodo);
        const getdata = JSON.parse(localStorage.getItem('data'));
        setupfilterary(getdata);
    }, []
  )


  

  // delete something from todo app

  const deleteTodo = (index) => {
    todo.splice(index, 1);
    settodo([...todo]);
    localStorage.setItem('todo', JSON.stringify(todo));
  };
  
  

  //new pdate array creation whrere store update areray
  const [upafilterary, setupfilterary] = useState([]);

  const filter = (index) => {
    const New = new Date();
    const date = New.getDay();
    const month = New.getMonth();
    const year = New.getYear();
    const hour = New.getHours();
    const minutes = New.getMinutes();
    const seconds = New.getSeconds();

    const completeOn =
      date +
      "-" +
      month +
      "-" +
      year +
      "  at  " +
      hour +
      " : " +
      minutes +
      " : " +
      seconds;

    let filtered = {
      ...todo[index],
      time : completeOn,
    };

    let uparray = [...upafilterary];
    uparray.push(filtered);
    setupfilterary(uparray);
    localStorage.setItem('data', JSON.stringify(uparray));
    deleteTodo()
  };

  // screen rendereing validiting using value ;

  const setscreenvalue = () => {
    
      setCompleteScreen(true);
    
  };
  const setscreenvaluec = () => {
    
      setCompleteScreen(false);
    
  };


const deleteupfilterary = (index) => {
    upafilterary.splice(index, 1);
    setupfilterary([...upafilterary]);
    localStorage.setItem('data', JSON.stringify(upafilterary));
  };



  


  return (
    <div className="content">
      <div className="container ">
        <h1 className="text-4xl ml-[35%] pt-7 font-bold font-sans text-white text-shadow-2xs text-shadow-red-50 alig ">
          To Do Application
        </h1>
        <div className="card drop-shadow-xl shadow-gren-500 ml-[10%] mt-[5%]   bg-white flex h-20 rounded-[20px] w-[72%] justify-center items-center mb-4">
          <input
            value={todo.title}
            onChange={(e) => setnewTitle(e.target.value)}
            type="text"
            className=" ml-7  pl-7 drop-shadow-2xl shadow-gray-400  rounded-2xl"
            placeholder="Title ..."
          />
          <input
            value={todo.description}
            onChange={(e) => setnewDescription(e.target.value)}
            type="text"
            className="pl-7 ml-7  rounded-2xl  drop-shadow-2xl shadow-gray-400 "
            placeholder="Description"
          />
          <button
            className="drop-shadow-2xl shadow-gray-400 px-3 py-1 bg-white! rounded-2xl mr-7 ml-7 "
            onClick={() => {
              play();
            }}
          >
            Add
          </button>
        </div>
        <button className="drop-shadow-2xl shadow-gray-500 ml-[10%] px-5 py-1 rounded-2xl " onClick={() => setscreenvalue()}>Completed</button>
        <button className="drop-shadow-2xl shadow-gray-500 ml-7  px-5 py-1 rounded-2xl " onClick={() => setscreenvaluec()}>Todo</button>

        <div className="show">
          {completeScreen == false &&
            todo.map((item, index) => (
              <div key={index}>
                <div className=" ml-[15%] justify-between mt-[2%] bg-white rounded-2xl flex  items-center w-[60%] h-25 drop-shadow-2xl shadow-gray-500">
                  <wow className="pl-2">
                    <h1 className="text-xl text-white font-bold  ">
                      {item.title}
                    </h1>
                    <h1 className="text-[15px] text-gray-500 pl-0">
                      {item.description}
                    </h1>
                  </wow>
                  <div className="btn">
                    <button
                      className="drop-shadow-2xl bg-red-900! shadow-gray-400 px-3 py-1 rounded-2xl mr-7 "
                      onClick={() => {
                        deleteTodo(index);
                      }}
                    >
                      Delete
                    </button>
                    <button
                      className="drop-shadow-2xl bg-green-700! shadow-gray-400 px-3 py-1 rounded-2xl mr-7 "
                      onClick={() => {
                        filter(index);
                      }}
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            ))}
          {completeScreen == true && 
            upafilterary.map((item, index) => (
              <div key={index}>
                <div className=" ml-[15%] justify-between mt-[2%] bg-white rounded-2xl flex  items-center w-[60%] h-25 drop-shadow-2xl shadow-gray-500">
                  <wow className="pl-2">
                    <h1 className="text-xl text-white font-bold  ">
                      {item.title}
                    </h1>
                    <h1 className="text-[15px] text-gray-500 pl-0">
                      {item.description}
                    </h1>
                    <h1 className="text-[15px] text-gray-500 pl-0">
                      {item.time}
                    </h1>
                    
                  </wow>
                  <button
                      className="drop-shadow-2xl bg-red-700! shadow-gray-400 px-3 py-1 rounded-2xl mr-7 "
                      onClick={() => {
                        deleteupfilterary(index);
                      }}
                    >Delet</button>
                </div>
              </div>
            ))}
        </div>
        
          
      </div>
    </div>
  );
};

export default App;
