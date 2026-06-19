import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import UseRefDemo from  './components/UseRefDemo'
import LoginContextProvider from './context/LoginContextProvider'


function App() {

  return (
    <LoginContextProvider>
      <div>
        < UseRefDemo />
      </div>
    </LoginContextProvider>
    
  )
}

export default App
