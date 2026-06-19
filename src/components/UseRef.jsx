import React,{useEffect, useState,useRef} from 'react'

const UseRef = () => {

    const [val,SetVal] = useState("");
    const count = useRef(0) //create mutable variable

    useEffect(()=>{
        count.current = count.current + 1 ;
    })

  return (
    <div>
        <input className='border-2 border-amber-900 text-3xl m-2 ' type='text' value={val} onChange={(e) => {SetVal(e.target.value)}}
        ></input>
        <h3 className='text-3xl font-medium text-amber-700'>Key clicked :: {count.current}</h3>
    </div>
  )
}

export default UseRef
