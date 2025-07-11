import { useState } from 'react'



function App() {
  const [color,setColor] = useState("violet");

  return (
    <div className="w-full h-screen duration-200"
    style={{backgroundColor:color}}>
      <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 '>
        <div className='flex flex-wrap justify-center shadow-lg gap-3 bg-white px-3 py-2 rounded-3xl'>
          <button className='outline-none px-4 rounded-3xl text-red-200' style={{backgroundColor:"red"}} onClick={()=>{setColor("red")}}>Red</button>
          <button className='outline-none px-4 rounded-3xl text-blue-200' style={{backgroundColor:"blue"}} onClick={()=>{setColor("blue")}}>Blue</button>
          <button className='outline-none px-4 rounded-3xl text-green-200' style={{backgroundColor:"green"}} onClick={()=>{setColor("green")}}>Green</button>
        </div>
      </div>

    </div>
  )
}

export default App
