import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";


export const fetchfollowedposts=createAsyncThunk(
    "community/fetchyourposts",
    async(logid)=>{
       const response=await axios.post(`${IP}/fetchyourposts`,{logid})
       return response.data
    }
)
export const fetcheveryposts=createAsyncThunk(
    "community/fetchallposts",
    async()=>{
       const response=await axios.post(`${IP}/fetchallposts`)
       return response.data
    }
)


const communityslice=createSlice({
    name:"community",
    initialState:{
        allpostsloading:false,
        allpostssuccess:false,
         
        followedpostsloading:false,
        followedpostssuccess:false,

        allposts:[],
        followedposts:[]
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(fetcheveryposts.fulfilled,(state,action)=>{
        state.allpostsloading=false,
        state.allpostssuccess=true,
        state.allposts=action.payload.data

     })
     .addCase(fetcheveryposts.pending,(state,action)=>{
        state.allpostsloading=true,
        state.allpostssuccess=false
     })

     .addCase(fetchfollowedposts.fulfilled,(state,action)=>{
        state.followedpostsloading=false,
        state.followedpostssuccess=true,
        state.followedposts=action.payload.data

     })
     .addCase(fetchfollowedposts.pending,(state,action)=>{
        state.followedpostsloading=true,
        state.followedpostssuccess=false
     })

     
    }
})

const communityreducer=communityslice.reducer
export default communityreducer