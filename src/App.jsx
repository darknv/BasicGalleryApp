import React, { useEffect, useState } from 'react'

const App = () => {

  const [imag, setImag] = useState([]);
  const [index, setIndex] = useState(1);
  const [loading, setLoading] = useState(false);


useEffect(() => {

     const getImage = async () => {

    setLoading(true);
    const res = await fetch(`https://picsum.photos/v2/list?page=${index}&limit=10`);
    const data = await res.json();
    setImag(data);
    setLoading(false);
    }

    getImage();

}, [index])


  
  return (
    <div className='bg-black p-4 text-white flex flex-col justify-between min-h-screen'>

      <div>

         {
        loading?(<h1 className='text-2xl text-gray-300 font-bold'>Loading...</h1>)
        : (
           <div className='grid grid-cols-5 gap-5 mb-15 mt-5'>
        {imag.map((elem, idxx)=>(
          <a key={idxx} href={elem.url}>
            <div>
                <img src={elem.download_url} className='h-45 w-full object-cover rounded-xl' />
                <h2>{elem.author}</h2>
            </div>
        </a>
        ))}
      </div>
        )
      }
      </div>
     

      <div className='flex items-center gap-5 justify-center '>
        <button className='bg-amber-500 text-black font-bold rounded p-2 cursor-pointer active:scale-95' onClick={()=>{
        if(index>1){
          setIndex(index-1)
        }
      }}>Prev</button>
      <h2>Page {index} </h2>
      <button className='bg-amber-500 text-black font-bold rounded p-2 cursor-pointer active:scale-95' onClick={()=>{
        setIndex(index+1)
      }}>Next</button>
      </div>
      
        
    </div>
  )
}

export default App