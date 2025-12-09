import logo from './logo.svg';
import './App.css';
import { useState,useCallback, useEffect } from 'react';
function App() {

  const [length, setLength] = useState(8)
  const [randomString, setRandomString] = useState("")
  
  const generateString = useCallback(() => {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&"
    let result = ""
    for(let i=0; i<length; i++){
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setRandomString(result)
  }, [length]);

  useEffect(() => {
    
  }, [generateString]);

  return (
    <div className='bg-slate-300 w-screen h-screen flex items-center justify-center flex-col'>
      <div className='bg-purple-400 w-[60%] h-[60%] flex items-center justify-center flex-col rounded-lg'>
        <h1 className='text-3xl text-blue-900 font-bold my-5'>Random String Generator</h1>
        <div className=''>
          <textarea name='text' className='text-center p-4 w-[300px] h-[60px] border border-slate-700 outline-none 
          rounded-lg my-3' value={randomString} readOnly />

          <div className='flex items-center justify-center flex-row gap-5'>
            <textarea type='number' placeholder='Enter length?' className='w-[130px] h-[50px] text-center p-2 border 
            border-slate-700 outline-none rounded-md' value={length} onChange={(e) => setLength(Number(e.target.value))}/>
            <button className='bg-black text-white rounded-md w-[100px] hover:bg-slate-900 p-2' onClick={generateString}>Generate
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
