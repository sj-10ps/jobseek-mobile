import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const followcountdata=createAsyncThunk(
    "followcountdata/followcountdata",
    async(logid)=>{
       const response=await axios.post(`${IP}/followingfollowercount`,{logid})
       return response.data
    }
)

const followcountdataslice=createSlice({
    name:"followcountdata",
    initialState:{
        followcountloading:false,
        followcountsuccess:false,
        followercount:null,
        followingcount:null,
        followerdata:[],
        followingdata:[]
        
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(followcountdata.fulfilled,(state,action)=>{
        state.followcountloading=false
        state.followcountsuccess=true
        state.followercount=action.payload.followercount
        state.followingcount=action.payload.followingcount
        state.followerdata=action.payload.followerdata
        state.followingdata=action.payload.followingdata

     })
     .addCase(followcountdata.pending,(state,action)=>{
        state.followcountloading=true
        state.followcountsuccess=false
     })
    }
})

const followcountdatareducer=followcountdataslice.reducer
export default followcountdatareducer