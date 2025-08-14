import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";
import Preferredjobs from "../components/Preferredjobs";

export const fetchjobs=createAsyncThunk(
    "fetchjobs/fetchjobs",
    async()=>{
       const response=await axios.get(`${IP}/fetchalljobs`)
       return response.data
    }
)
export const fetchpreferred=createAsyncThunk(
    "fetchjobs/fetchpreferred",
    async(userid)=>{
       const response=await axios.post(`${IP}/fetchpreferredjob`,{userid})
       return response.data
    }
)
export const fetchapplied=createAsyncThunk(
    "fetchjobs/fetchapplied",
    async(userid)=>{
       const response=await axios.post(`${IP}/appliedjobs`,{userid})
       return response.data
    }
)


const fetchjobsslice=createSlice({
    name:"fetchjobs",
    initialState:{
        alljobloading:false,
        alljobsuccess:false,
         
        appliedsuccess:false,
        appliedloading:false,

        preferredloading:false,
        preferredsuccess:false,

        alljobdata:[],
        preferredjobsdata:[],
        appliedjobsdata:[]
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(fetchjobs.fulfilled,(state,action)=>{
        state.alljobloading=false,
        state.alljobsuccess=true,
        state.alljobdata=action.payload.data

     })
     .addCase(fetchjobs.pending,(state,action)=>{
        state.alljobloading=true,
        state.alljobsuccess=false
     })

     .addCase(fetchpreferred.fulfilled,(state,action)=>{
        state.preferredloading=false,
        state.preferredsuccess=true,
        state.preferredjobsdata=action.payload.data

     })
     .addCase(fetchpreferred.pending,(state,action)=>{
        state.preferredloading=true,
        state.preferredsuccess=false
     })

     .addCase(fetchapplied.fulfilled,(state,action)=>{
        state.appliedloading=false,
        state.appliedsuccess=true,
        state.appliedjobsdata=action.payload.data

     })
     .addCase(fetchapplied.pending,(state,action)=>{
        state.appliedloading=true,
        state.appliedsuccess=false
     })
    }
})

const fetchjobsreducer=fetchjobsslice.reducer
export default fetchjobsreducer