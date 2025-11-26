import React, { useEffect, useState } from 'react'
import Card from './Card'
import {getitems} from '../helper/item'
import { MdOutlineTimer } from "react-icons/md";
import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'
import { useNavigate } from 'react-router-dom';

 const Max_cards=10
function Mindgame() {
   

    const [cardsData,setCardsData]=useState([])
    const[flipCard,setFlipCard]=useState(-1)
    const[count,setCount]=useState(0)
    const[flipCount,setFlipCount]=useState(0)
    const[score,setScore]=useState(0)
    

    const navigate=useNavigate()

    const checkForMatch=(currentCardId)=>{
      if(cardsData[currentCardId].name==cardsData[flipCard].name){
        //found pair
        cardsData[currentCardId].status='match'
        cardsData[flipCard].status='match'
        setCardsData([...cardsData])

       
      }
      else{
        cardsData[currentCardId].status='mismatch'
        cardsData[flipCard].status='mismatch'
        setCardsData([...cardsData])
        setTimeout(()=>{
          cardsData[currentCardId].status=''
        cardsData[flipCard].status=''
        setCardsData([...cardsData])
        },1000)

      }
      setFlipCard(-1)
      setFlipCount(flipCount+1)
     
      

    }

    useEffect(()=>{
        setCardsData(getitems(Max_cards))
    },[Max_cards])

    const onCardFlip=(id)=>{
      if(flipCard === -1 ){
        //first card
        setFlipCard(id)
        cardsData[id].status='flipped'
      }
      else{
        //looking for pair
        checkForMatch(id)
      }
    }

useEffect(() => {
  const interval = setInterval(() => {
    setCount(prev => prev + 1);
  }, 1000);

  return () => clearInterval(interval);  
}, []); 


    useEffect(() => {
  if (cardsData.length > 0 && cardsData.every(card => card.status === "match")) {
    Swal.fire({
  title: `🎉 Congratulations!You Scored ${score}`,
 html: `
  <strong style="color: #14131eff;">Time: ${count}</strong><br/>
  <strong style="color: #14131eff;">Flips: ${flipCount}</strong><br/>
`,
  imageUrl: "https://i.pinimg.com/originals/5f/13/85/5f13852e35e476ee3797bbbe0bae1fc1.gif",
  imageWidth: 400,
  imageHeight: 200,
  imageAlt: "Custom image",
    confirmButtonText: "Play Again",     
  confirmButtonColor: "#7598e9ff",        
  confirmButtonAriaLabel: "Play Again", 
  

  showCancelButton: false,
}).then((result) => {
  if (result.isConfirmed) {
    navigate("/"); 
  }
});;
 
  }
}, [cardsData]);

useEffect(()=>{
    flipCount==10 ? setScore(10) : flipCount<=15 ? setScore(9) :
flipCard<=20? setScore(8) :flipCard<=25? setScore(7)
:flipCard<=30? setScore(6) : setScore(5)
})

  return (
    <div>
        <div className="flex align-center justify-center mt-5">
            <MdOutlineTimer  className='text-white text-3xl'/>
            <span className='text-xl text-white ms-2'>{count}</span>
        </div>
       <div className="game flex align-center justify-center mt-5">
        <div className=" grid grid-cols-[repeat(4,120px)] gap-5 mt-5">
        
         {
            cardsData?.map((cardsData,index)=>
            <Card key={index} id={index}
            cardsData={cardsData} onCardFlip={onCardFlip}/>)
         }  
        </div>
       </div>
      
    </div>
  )   
}

export default Mindgame
