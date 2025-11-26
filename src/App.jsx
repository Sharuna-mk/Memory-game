import {  Route, Routes } from 'react-router-dom'
import './App.css'
import Startingpage from './Startingpage'
import Mindgame from './components/Mindgame'

function App() {


  return (
    <>
    
     <Routes>
      <Route path='/' element={<Startingpage/>}/>
      <Route path='/memorygame' element={<Mindgame/>}/>
     </Routes>
    </>
  )
}

export default App
