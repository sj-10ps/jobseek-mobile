import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const uploadcertificatedata=createAsyncThunk(
    "uploadcertificate/uploadcertificatedata",
    async(formdata)=>{
        const response=await axios.post(`${IP}/certification`,formdata,{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)



const uploadcertificateslice=createSlice({
    name:'uploadcertificate',
    initialState:{
     loading:false,
     success:false
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(uploadcertificatedata.pending,(state)=>{
        state.loading=true
        state.success=false
      })
      .addCase(uploadcertificatedata.fulfilled,(state,action)=>{
        state.loading=false
        state.success=true
        
      })    
    }
})

const uploadcertificatereducer=uploadcertificateslice.reducer
export default uploadcertificatereducer

