import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({theme, setTheme}) => {
    useEffect(()=>{
        if(theme==='dark'){
            document.documentElement.classList.add('dark')
        }else{
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    },[theme])
  return (
    <div>
      <button>{theme==='dark' ? (<img src={assets.sun_icon} onClick={()=>setTheme('light')}/>) : (<img src={assets.moon_icon} onClick={()=>setTheme('dark')}/>)}</button> 
    </div>
  )
}

export default ThemeToggleBtn
