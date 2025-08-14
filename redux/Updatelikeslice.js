import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const updatelike=createAsyncThunk(
    "updatelike/updatelikecount",
    async({postid,logid,isliked})=>{
       const response=await axios.post(`${IP}/updatelike`,{postid,logid,isliked})
       return response.data
    }
)

const updatelikeSlice=createSlice({
    name:"updatelike",
    initialState:{
        likeloading:false,
        likesuccess:false,
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(updatelike.fulfilled,(state,action)=>{
        state.likeloading=false,
        state.likesuccess=action.payload.status==="ok"
     })
     .addCase(updatelike.pending,(state,action)=>{
        state.likeloading=true,
        state.likesuccess=false
     })
    }
})

const updatelikereducer=updatelikeSlice.reducer
export default updatelikereducer