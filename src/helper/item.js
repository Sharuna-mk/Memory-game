const items=[
    {
        name:'Rocket',
        image:'https://image2url.com/images/1764029136683-e4e51404-3342-4ffc-9484-1311094fbed2.png'
    },
    {
        name:'Earth',
        image:'https://image2url.com/images/1764029754638-6953c469-0cb6-4f8f-91ae-dbe72908f0c9.png'
    },
    {
        name:'Moon',
        image:'https://image2url.com/images/1764029865793-0e3d8e88-b394-4ea7-bc17-82f2fde70afa.png'
    },
    {
        name:'Saturn',
        image:'https://image2url.com/images/1764029934691-93828be8-9def-4f33-8d52-ad4ae3ac872c.png'
    },
     {
        name:'Astronaut',
        image:'https://image2url.com/images/1764030022298-ac8c3daa-84eb-486e-8abd-0d22e5d88311.png'
    },
    {
        name:'Alien',
        image:'https://image2url.com/images/1764030105930-6df169cd-6b0c-45c6-9932-76ef0dd496f1.png'
    },
    {
        name:'Comet',
        image:'https://image2url.com/images/1764030170962-ab7e03b9-dfdf-4b2c-97af-61234f8ac41e.png'
    },
   
    {
        name:'Star',
        image:'https://image2url.com/images/1764030232838-93e5fa67-d0be-4fa7-93c4-3385056a9492.png'
    },
    {
        name:'Sun',
        image:'https://image2url.com/images/1764030537424-a9136911-cb8a-4071-ac11-41ec59df9bfb.png'
    },
    {
        name:'Jupiter',
        image:'https://image2url.com/images/1764030780732-cca4331b-f56a-4d8d-92ea-576e19058b0a.png'
    },
    
]

const getitems=(count=2) => {
  const res=[];
  for(let i=0;i<count;i++){
    res.push({
        name:items[i].name,
        image:items[i].image,
        status:''
    })
    res.push({
        name:items[i].name,
        image:items[i].image,
        status:''
    })
  }
  return res.sort(() => Math.random() - 0.5)
}

export {getitems}