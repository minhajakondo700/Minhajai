'use client'
import { useState } from 'react'

export default function Home() {
  const [msg,setMsg]=useState('')
  const [res,setRes]=useState('')

  const send=async()=>{
    const r=await fetch('/api/ai',{
      method:'POST',
      body:JSON.stringify({prompt:msg})
    })
    const d=await r.json()
    setRes(d.reply)
  }

  return (
    <div style={{padding:40}}>
      <h1>🔥 AI PRO SaaS</h1>

      <input
        placeholder='Ask AI...'
        onChange={e=>setMsg(e.target.value)}
        style={{padding:10,width:'300px',color:'black'}}
      />

      <button onClick={send} style={{marginLeft:10}}>
        Send
      </button>

      <p>{res}</p>
    </div>
  )
}