import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const followunfollow=createAsyncThunk(
    "followunfollow/followunfollow",
    async({followingid,followerid})=>{
       const response=await axios.post(`${IP}/managefollowing`,{followingid,followerid})
       return response.data
    }
)

const followunfollowslice=createSlice({
    name:"followunfollow",
    initialState:{
        changeloading:false,
        changesuccess:false,
    
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(followunfollow.fulfilled,(state,action)=>{
        state.changeloading=false
        state.changesuccess=true
      

     })
     .addCase(followunfollow.pending,(state,action)=>{
        state.changeloading=true
        state.changesuccess=false
     })
    }
})

const followunfollowreducer=followunfollowslice.reducer
export default followunfollowreducer