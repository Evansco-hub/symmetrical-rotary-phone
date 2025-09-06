import React from 'react'
import { createRoot } from 'react-dom/client'
import HQGame from './ui/HQGame.jsx'
import './styles.css'

const root = createRoot(document.getElementById('root'))
root.render(<HQGame />)
