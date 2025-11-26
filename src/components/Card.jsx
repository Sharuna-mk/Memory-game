import React from 'react'

function Card({cardsData,onCardFlip,id}) {
  return (
    <>
    <div className="flex align-center justify-center">
 <div className={`card ${cardsData?.status && 'flipped'}
   ${cardsData?.status}
  `} onClick={()=>!cardsData?.status && onCardFlip(id)}>

        {
          <img src={cardsData?.image} alt="" width={'100px'} height={'100px'}/>
        }
    </div>
    </div>
   
    </>
  )
}

export default Card
