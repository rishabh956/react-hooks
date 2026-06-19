import React,{useRef} from 'react'

const UseRefDemo = () => {

    const inputEle = useRef();

    const handleClick = () =>{
        //when button is click change width of input field to twice 
        console.log(inputEle.current)
        inputEle.current.style.width = "500px" ;
        inputEle.current.focus();
    }

  return (
    <div>
        <input type='text' className='text-2xl border-2 border-b-amber-700 m-2' ref={inputEle}></input>
        <br></br>
        <button className='text-2xl border-2 m-2 font-medium text-black-400 bg-gray-200' onClick={handleClick}> Click here </button>
      
    </div>
  )
}

export default UseRefDemo
