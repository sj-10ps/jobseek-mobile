import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const uploadedducation=createAsyncThunk(
    "uploadedducation/uploadedducation",
    async(formdata)=>{
        const response=await axios.post(`${IP}/uploadeducationdetails`,formdata,{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)



const uploadedducationSlice=createSlice({
    name:'uploadducation',
    initialState:{
     loading:false,
     success:false
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(uploadedducation.pending,(state)=>{
        state.loading=true
        state.success=false
      })
      .addCase(uploadedducation.fulfilled,(state)=>{
        state.loading=false
        state.success=true
        
      })    
    }
})

const uploadedducationreducer=uploadedducationSlice.reducer
export default uploadedducationreducer

