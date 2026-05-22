import { createContext, useEffect, useState } from 'react'
import React from 'react'
import main from '../gemini'

export const datacontext = createContext()

const UserContext = ({ children }) => {
  let[speaking, setSpeaking] = useState(false);
  let[prompt, setPrompt] = useState('listening...')
  let[response, setRespose] = useState(false)

  // 🔊 Speak Function
  function speak(text) {

    let text_speak = new SpeechSynthesisUtterance(text)

    text_speak.volume = 1
    text_speak.rate = 1
    text_speak.pitch = 1
    text_speak.lang = 'hi-GB'

    window.speechSynthesis.speak(text_speak)
  }

  // 🤖 AI Response Function
  async function aiResponse(prompt) {

    let text = await main(prompt)
    let newText = text.split("**")&& text.split("*")&& text.replace("google", "Nishant Jangid")&& text.replace("Google", "Nishant Jangid")
    setPrompt(newText)
    speak(newText)
    setRespose(true)
    setTimeout(()=>{
      setSpeaking(false)
    }, 8000)
  }

  // 🎤 Speech Recognition
  let speechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition

  let recognition = new speechRecognition()

  // ✅ बार-बार mic start नहीं होगा
  recognition.continuous = false

  recognition.interimResults = false

  // 🎙️ Voice Result
  recognition.onresult = async (e) => {

    // ✅ result आते ही mic बंद
    recognition.stop()

    let transcript = e.results[0][0].transcript

    setPrompt(transcript)
    takeCommand(transcript.toLowerCase())
  }

    useEffect(() => {
    
  }, [])


    function takeCommand(command){
      if(command.includes('open') && command.includes('youtube')){
        window.open('https://www.youtube.com/', '_blank')
        speak('opening Youtube')
        setRespose(true)
        setPrompt('opening Youtube...')
        setTimeout(()=>{
      setSpeaking(false)
    }, 5000)

      }
     else if(command.includes('open') && command.includes('google')){
        window.open('https://www.google.com/', '_blank')
        speak('opening Google')
        setRespose(true)
        setPrompt('opening Google...')
        setTimeout(()=>{
      setSpeaking(false)
    }, 5000)

      }
     else if(command.includes('open') && command.includes('google')){
        window.open('https://www.instagram.com/', '_blank')
        speak('opening instagram')
        setRespose(true)
        setPrompt('opening instagram...')
        setTimeout(()=>{
      setSpeaking(false)
    }, 5000)

      }

      else if(command.includes('time')){
        let time = new Date().toLocaleString(undefined,
          {hour:'numeric', minute:'numeric'}
        )

        speak(time)
        setRespose(true)
        setPrompt(time)
        setTimeout(()=>{
      setSpeaking(false)
    }, 5000)
      }

      else if(command.includes('date')){
        let date = new Date().toLocaleString(undefined,
          {day:'numeric', month:'short'}
        )

        speak(date)
        setPrompt(date)
        setRespose(true)
        setTimeout(()=>{
      setSpeaking(false)
    }, 5000)
      }

      else{
        aiResponse(command)
      }
    }

  // 📦 Context Value
  let value = {
    recognition,
    speaking,
    setSpeaking,
    prompt, 
    setPrompt, 
    response,
    setRespose
  }

  return (
    <div>
      <datacontext.Provider value={value}>
        {children}
      </datacontext.Provider>
    </div>
  )
}

export default UserContext