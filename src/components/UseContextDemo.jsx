import React,{useContext} from 'react'
import { LoginContext } from '../context/LoginContextProvider'

const UseContextDemo = () => {
    const login = useContext(LoginContext);
    console.log(login)
  return (
    <div>
      <h2 className='text-2xl font-medium text-cyan-800'>Hi This is useContext hooks Demo :: {String(login)}</h2>
    </div>
  )
}

export default UseContextDemo
