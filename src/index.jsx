import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Blog from './blog.jsx'
import { BrowserRouter } from 'react-router-dom'

const root = createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <Blog />
  </BrowserRouter>
)
