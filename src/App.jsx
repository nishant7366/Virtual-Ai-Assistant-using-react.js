import React, { useContext } from 'react'
import va from './assets/ai.png'
import speakimg from './assets/speak.gif'
import aigif from './assets/aiVoice.gif'
import './App.css'
import { CiMicrophoneOn } from "react-icons/ci";
import { datacontext } from './context/UserContext';

const App = () => {
  let {recognition, speaking, setSpeaking, prompt, response, setPrompt, setRespose} = useContext(datacontext);

  
  return (
    <div className='main'>
   <img src={va} alt="" id="shifra" />
   <span>I'm Shifra, Your Advanced Virtual Assistant</span>


   {!speaking? <button onClick={()=>{
    setPrompt('listening...')
    setSpeaking(true)
    setRespose(false)
     recognition.start()
   }}>Click here  <CiMicrophoneOn /></button>
   :
    <div className='response'>
      {!response ? <img src={speakimg} alt=""  id='speak' />
      : 
      <img src={aigif} alt=""  id='aigif' />
       }
      
      <p>{prompt}</p>
    </div>
   }
   
      
    </div>
  )
}

export default App
