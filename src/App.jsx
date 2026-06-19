import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import UseContextDemo from  './components/UseContextDemo'
import LoginContextProvider from './context/LoginContextProvider'


function App() {

  return (
    <LoginContextProvider>
      <div>
        < UseContextDemo />
      </div>
    </LoginContextProvider>
    
  )
}

export default App
