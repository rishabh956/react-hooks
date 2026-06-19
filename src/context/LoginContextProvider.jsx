import React,{createContext, useState} from 'react'

export const LoginContext = createContext();

const LoginContextProvider = ({children}) => {

    const [userDetails,SetUserDetails] = useState(true)

  return (
    <LoginContext.Provider value={userDetails}>
        {children}
    </LoginContext.Provider>
  )
}

export default LoginContextProvider;
