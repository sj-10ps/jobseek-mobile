import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const uploaddefaultresume=createAsyncThunk(
    "uploaddefaultresume/uploaddefaultresume",
    async(formdata)=>{
        const response=await axios.post(`${IP}/uploadresume`,formdata,{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)


export const uploadcustomresume=createAsyncThunk(
    "uploaddefaultresume/uploadcustomresume",
    async(formdata)=>{
        const response=await axios.post(`${IP}/uploadcustomresume`,formdata,{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)


const uploaddefaultresumeslice=createSlice({
    name:'uploaddefaultresume',
    initialState:{
     loading:false,
     success:false,
     customloading:false,
     customsuccess:false,
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(uploaddefaultresume.pending,(state)=>{
        state.loading=true
        state.success=false
      })
      .addCase(uploaddefaultresume.fulfilled,(state,action)=>{
        state.loading=false
        state.success=action.payload.status==="ok"
      })   
       .addCase(uploadcustomresume.pending,(state)=>{
        state.customloading=true
        state.customsuccess=false
      })
      .addCase(uploadcustomresume.fulfilled,(state,action)=>{
        state.customloading=false
        state.customsuccess=action.payload.status==="ok"
      })    
    }
})

const uploaddefaultresumereducer=uploaddefaultresumeslice.reducer
export default uploaddefaultresumereducer

