import React, { useState } from 'react'

const UseStateDemo = () => {
    // const [count,setCount] = useState(0) ;
    // const [name,setName] = useState("");

    const [details,setDetails] = useState({counter:0,name:""});
    const [text,setText] = useState("");

    const onClick = () =>{
        setDetails((prev)=>({
            ...prev,
            counter:prev.counter +1
        }));
    }

    const reset = () =>{
        setText("");
        setDetails({counter:0,name:""});
    }

    const updateName = (e) =>{
        setText(e.target.value);
        setDetails((prev) => ({
            ...prev,
            name: e.target.value
        }));

    }

  return (
    <div>
        <br></br>
        <input type='text' value={text} className='border border-gray-600 rounded-lg px-4 py-2' onChange={(e) => updateName(e)}></input>
      <h1 className="text-3xl font-bold text-blue-500 ml-4">{details.name} has incresed a Counter : {details.counter} </h1>
      <div className="flex gap-4">
        <button className="bg-blue-500 text-white px-4 py-1 border-r-2" onClick={onClick}>Click</button>
        <button className="bg-blue-500 text-white px-4 py-1 round" onClick={reset}>Reset Counter</button>
      </div>
    </div>
  )
}

export default UseStateDemo