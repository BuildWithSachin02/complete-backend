import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import CreatePost  from "./pages/CreatePost.jsx"
import Feed from './pages/Feed.jsx'

export default function App() {
  return (
   
    <Routes>
      <Route path="/" element={<CreatePost/>}/>
      <Route path="/feed" element={<Feed/>}/>
    </Routes>
  )
}
