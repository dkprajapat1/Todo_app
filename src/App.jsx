import { useState, useEffect } from 'react'
import './App.css'
import { v4 as uuidv4 } from 'uuid';  // uuid npm for uniq id generate
import Navbar from './components/Navbar'
import Footer from './components/Footer';
function App() {
  const [value, setvalue] = useState("");
  const [todos, settodo] = useState(() => {
    let data = localStorage.getItem('todos')
    return data ? JSON.parse(data) : [];
  });
  const [check, setcheck] = useState(false);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])


  const handleinput = (e) => {
    setvalue(e.target.value);
  }
  const add_button = () => {
    settodo([...todos, { value, istrue: false, id: uuidv4() }])
    setvalue("")
  }

  const handle_check = (e) => {
    let id = e.target.name;
    let ind = todos.findIndex(item => {
      return item.id === id;
    })
    let newtodos = [...todos];
    newtodos[ind].istrue = !(newtodos[ind].istrue);
    settodo(newtodos);
  }

  const delet_btn = (e, id) => {
    let newArr = todos.filter(item => item.id !== id);
    settodo(newArr);
  }

  const edit_btn = (e, id) => {
    let idx = todos.findIndex(item => {
      return item.id === id;
    })
    let newArr = [...todos];
    setvalue(newArr[idx].value);
    newArr = todos.filter(item => item.id !== id);
    settodo(newArr);
  }
  const delet_all = () => {
    settodo("")
  }
  const check_all = () => {
    setcheck(!check)

  }
  return (
    <>
      <Navbar />

      <div className='bg-green-200 w-[95vw] md:w-[60vw] justify-self-center mt-[10vh] p-10 rounded-2xl' >
        <li className='list-none font-bold font-sans'>Add Todo</li>
        <div className='flex mt-2'>
          <input className='bg-white mr-2 px-2 w-[50%] rounded' type="text" value={value} onChange={handleinput} placeholder='Enter task' />
          <button className="bg-green-900 py-2 px-4 rounded-xl text-white hover:scale-95 duration-200 cursor-pointer disabled:bg-green-950 disabled:cursor-not-allowed" onClick={add_button} disabled={value.length < 1} >Add</button>
        </div>
        <div className='w-[90%] h-0.5 bg-black/40 justify-self-center my-10'></div>
       <div className='flex justify-between'>
        <div > <input type="checkbox" onChange={check_all} checked={check} /> Show all</div>
        <button className="bg-green-900 py-1 px-2 rounded text-white hover:scale-95 duration-200 cursor-pointer " onClick={delet_all}  >Delete</button>

       </div>
        {todos.length == 0 ?
          <div className='my-3 font-sans'>Add something...</div> :
          todos.map(data => {
            return (check || !data.istrue) && <div key={Math.random()} className='my-2 flex bg-green-300 py-3 px-5 justify-between'>
              <div className='flex w-[40vw] md:w-[90%]'>
                <input className='m-2' type="checkbox" name={data.id} checked={data.istrue} onChange={handle_check} />
                <div className={`${data.istrue ? "line-through" : ""} max-w-[60%]`}>{data.value}</div>
              </div>
              <div className='flex'>
                <button className='bg-green-900 py-1 px-2 rounded-xl text-white mx-1 hover:scale-85 cursor-pointer duration-200 h-fit' onClick={(e) => { delet_btn(e, data.id) }}>Del</button>
                <button className='bg-green-900 py-1 px-2 rounded-xl text-white mx-1 hover:scale-85 cursor-pointer duration-200 h-fit' onClick={(e) => { edit_btn(e, data.id) }}>Edit</button>
              </div>
            </div>
          })
        }
      </div>
      <Footer/>
    </>
  )
}

export default App
