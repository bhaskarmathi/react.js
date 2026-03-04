import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Car from './component.tsx'
import MyButton from './component2.tsx'
import Bus from './component3.tsx'
import Avengers, { ProductCard } from './component4.tsx'
//import  {useState}  from "react"
import Counter from "./component5.tsx";


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App/>
    <Car/>
    <MyButton title="Click Me"/>
    <Bus/>
    <Avengers/><ProductCard title="Product" price="$99"/>
    <Counter/>
  </StrictMode>,
)
