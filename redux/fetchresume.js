import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const fetchdefaultresume=createAsyncThunk(
    "fetchresume/fetchdefaultresume",
    async(userid)=>{
        const response=await axios.post(`${IP}/fetchresume`,{userid},{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)
export const fetchcustomresume=createAsyncThunk(
    "fetchresume/fetchcustomresume",
    async(userid)=>{
        const response=await axios.post(`${IP}/fetchcustomresume`,{userid},{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)



const fetchresumeslice=createSlice({
    name:'fetchresume',
    initialState:{
     defaultloading:false,
     defaultsuccess:false,
     customloading:false,
     customsuccess:false,
     defaultresume:null,
     customresume:[],
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(fetchdefaultresume.pending,(state)=>{
        state.defaultloading=true
        state.defaultsuccess=false
      })
      .addCase(fetchdefaultresume.fulfilled,(state,action)=>{
        state.defaultloading=false
        state.defaultsuccess=true
        state.defaultresume=action.payload.data
        
      })    
       .addCase(fetchcustomresume.pending,(state)=>{
        state.customloading=true
        state.customsuccess=false
      })
      .addCase(fetchcustomresume.fulfilled,(state,action)=>{
        state.customloading=false
        state.customsuccess=true
        state.customresume=action.payload.data
        
      })    
    }
})

const fetchresumeslicereducer=fetchresumeslice.reducer
export default fetchresumeslicereducer

