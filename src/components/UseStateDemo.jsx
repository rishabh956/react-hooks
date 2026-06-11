import React, { useState } from 'react'

const UseStateDemo = () => {
    const [count,setCount] = useState(0) ;
    const [name,setName] = useState("");

    const onClick = () =>{
        setCount(count+1);
    }

    const reset = () =>{
        setCount(0);
    }

  return (
    <div>
        <br></br>
        <input type='text' className='border border-gray-600 rounded-lg px-4 py-2' onChange={(e) => setName(e.target.value)}></input>
      <h1 className="text-3xl font-bold text-blue-500 ml-4">{name} has incresed a Counter : {count} </h1>
      <div className="flex gap-4">
        <button className="bg-blue-500 text-white px-4 py-1 round" onClick={onClick}>Click</button>
        <button className="bg-blue-500 text-white px-4 py-1 round" onClick={reset}>Reset Counter</button>
      </div>
    </div>
  )
}

export default UseStateDemo
