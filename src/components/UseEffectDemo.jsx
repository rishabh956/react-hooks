import React,{useEffect, useState} from 'react'

const UseEffectDemo = () => {
    const [count,setCount] = useState(0);
    const [otherCount,setOtherCount] = useState(0);
    const [time,setTime] = useState(0);

    // useEffect(() =>{
    //     document.title = `${otherCount} new message !!`;
    // },[otherCount]);

    // run only once when we are passing empty array, used when fetching a data from API
    //  useEffect(() =>{
    //     document.title = `${count} new message !!`;
    // },[]);

    useEffect(() =>{
        const timer = setInterval(() => {
            setTimeout(time +1);
        },1000);
    });

    //we need to add the clean up function in return when we need to stop repeated side effect


  return (
    <div>
        <h3 className='text-3xl text-yellow-600 font-bold'>{time} in seconds</h3>
        <h1 className='text-3xl font-bold text-blue-500'>{count} new message !!</h1>
      <button className='border border-gray-500 px-4 py-2 text-xl' onClick={() => setCount(count+1)}>Increase</button>
      <button className='border border-gray-500 px-6 py-2 text-xl' onClick={() => setOtherCount(otherCount+5)}>Increase by 5</button>
    </div>
  )
}

export default UseEffectDemo
