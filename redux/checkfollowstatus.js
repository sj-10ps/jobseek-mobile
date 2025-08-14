import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const checkfollow=createAsyncThunk(
    "checkfollow/checkfollow",
    async({followingid,followerid})=>{
       const response=await axios.post(`${IP}/checkfollowstatus`,{followingid,followerid})
       return response.data
    }
)

const checkfollowslice=createSlice({
    name:"checkfollow",
    initialState:{
        followloading:false,
        followsuccess:false,
        followdata:{}
        
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(checkfollow.fulfilled,(state,action)=>{
        state.followloading=false
        state.followsuccess=true
        state.followdata=action.payload.data

     })
     .addCase(checkfollow.pending,(state,action)=>{
        state.followloading=true
        state.followsuccess=false
     })
    }
})

const checkfollowreducer=checkfollowslice.reducer
export default checkfollowreducer