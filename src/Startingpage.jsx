import React from 'react'
import { Link } from 'react-router-dom'


function Startingpage() {
  return (
    <>
   <div className="startpage flex align-center justify-center">
     <Link to={'/memorygame'}>
        <button type="button" className="btn mt-70 ms-10">
 <strong>START</strong>
  <div id="container-stars">
    <div id="stars"></div>
  </div>

  <div id="glow">
    <div className="circle"></div>
    <div className="circle"></div>
  </div>
</button>
</Link>
   </div>
    </>
  )
}

export default Startingpage
