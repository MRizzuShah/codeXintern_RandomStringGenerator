import logo from './logo.svg';
import './App.css';
import { useState, useCallback } from 'react';
function App() {

  const [length, setLength] = useState()
  const [randomString, setRandomString] = useState("")

  const generateString = useCallback(() => {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%&"
    let result = ""
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    setRandomString(result)
  }, [length]);


  return (
    <div className='bg-slate-50 min-w-screen h-screen flex items-center justify-center flex-col'>

      <div className='bg-purple-100 w-[90%] flex items-center justify-start flex-col rounded-lg'>
        <h1 className=' flex items-center justify-center bg-purple-400 text-3xl font-bold w-full p-3 rounded-t-lg'>Random Password Generator</h1>

        <div className='flex flex-col items-center justify-center bg-purple-200 text-lg rounded-lg py-5 my-5 w-[60%] gap-y-4'>
          <label className='text-lg font-bold'>Password Length</label>
          <input type='number' min="1" max="100" placeholder='Enter password length here...' className='text-center p-3 w-[80%] border border-slate-700 outline-none rounded-lg' value={length} onChange={(e) => setLength(Number(e.target.value))} />

          <label className='text-lg font-bold'>Generated Password</label>
          <textarea name='text' className='text-center p-4 w-[80%] border border-slate-700 outline-none 
          rounded-lg' value={randomString} placeholder='Your generated password will appear here...' readOnly />
          <button className='bg-purple-400 font-bold rounded-md w-[80%] hover:bg-purple-500 p-3' onClick={generateString}>Generate
          </button>
        </div>

        {/* Developer Credit & Tech stack */}
  <div className='w-full mt-auto border-t border-purple-300 p-3 flex items-center justify-center'>
    <p className='text-sm text-slate-700 font-medium m-0'>
      Developed by Ijhar Shah | React.js & Tailwind CSS
    </p>
  </div>


      </div>

    </div>
  );
}

export default App;
