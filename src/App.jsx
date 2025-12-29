import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {increment, decrement, increseby5} from "./redux/features/counterSlice";
const App = () => {

  const dispatch = useDispatch()
  const count = useSelector((state)=> state.counter.value)

  return (
    <div className='outer'>
      <div className='div1'>
        <h1>{count}</h1>
      </div>
      
      <div className='div2'>
        <button onClick={()=>{
        dispatch(increment())
      }}>
        Increment
      </button>

      <button onClick={()=>{
        dispatch(decrement())
      }}>
        Decrement
      </button>

      <button onClick={()=>{
        dispatch(increseby5())
      }}>Increse by 5</button>
      </div>
    </div>
  )
}

export default App

