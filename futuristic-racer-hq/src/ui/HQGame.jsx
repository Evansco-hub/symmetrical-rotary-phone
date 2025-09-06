import React, { useState } from 'react'

export default function HQGame(){
  const [menu, setMenu] = useState('main')
  return (
    <div style={{position:'absolute', inset:0, display:'grid', placeItems:'center', color:'#fff'}}>
      <img src="/logo.png" alt="Futuristic Racer HQ" style={{position:'absolute', top:30, left:'50%', transform:'translateX(-50%)', width:360, filter:'drop-shadow(0 0 20px rgba(255,120,0,.5))'}}/>
      <div className="panel" style={{display:'flex', gap:12}}>
        <button className="panel" onClick={()=>setMenu('race')}>Quick Race</button>
        <button className="panel" onClick={()=>setMenu('garage')}>Garage</button>
        <button className="panel" onClick={()=>setMenu('quit')}>Quit</button>
      </div>
      <div style={{position:'absolute', bottom:16, opacity:.65}}>WASD/Arrows = Drive • Shift = Brake • Space = Nitro</div>
    </div>
  )
}
