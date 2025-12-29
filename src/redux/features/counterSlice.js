import { createSlice } from "@reduxjs/toolkit";

export const countSlice =createSlice({
   name :"counter",
   initialState:{
      value:0
   },

   reducers:{
      increment :(state)=>{
         state.value += 1
      },
      decrement :(state)=>{
         state.value -= 1
      },
      increseby5:(state)=>{
         state.value +=5
      }
   }

})

export const {increment, decrement, increseby5}= countSlice.actions
export default countSlice.reducer