import React, { useState } from 'react'

const UseStateDemo = () => {
    const [count,setCount] = useState(0) ;

    const onClick = () =>{
        setCount(count+1);
    }

    const reset = () =>{
        setCount(0);
    }

  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-500 ml-4">Counter : {count} </h1>
      <div className="flex gap-4">
        <button className="bg-blue-500 text-white px-4 py-1 round" onClick={onClick}>Click</button>
        <button className="bg-blue-500 text-white px-4 py-1 round" onClick={reset}>Reset Counter</button>
      </div>
    </div>
  )
}

export default UseStateDemo
