import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const applyjob=createAsyncThunk(
    "applyjob/applyjob",
    async({userid,type,jobid})=>{
       const response=await axios.post(`${IP}/applyforjob`,{userid,type,jobid})
       return response.data
    }
)

const applyjobslice=createSlice({
    name:"applyjob",
    initialState:{
        applyloading:false,
        applysuccess:false,
       
        
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(applyjob.fulfilled,(state,action)=>{
        state.applyloading=false
        state.applysuccess=true
       

     })
     .addCase(applyjob.pending,(state,action)=>{
        state.applyloading=true
        state.applysuccess=false
     })
    }
})

const applyjobreducer=applyjobslice.reducer
export default applyjobreducer