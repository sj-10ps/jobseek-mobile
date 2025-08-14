import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const uploadskills=createAsyncThunk(
    "uploadskills/uploadskills",
    async(formdata)=>{
        const response=await axios.post(`${IP}/uploadskills`,formdata,{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)



const uploadskillsslice=createSlice({
    name:'uploadskills',
    initialState:{
     loading:false,
     success:false
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(uploadskills.pending,(state)=>{
        state.loading=true
        state.success=false
      })
      .addCase(uploadskills.fulfilled,(state,action)=>{
        state.loading=false
        state.success=true
        
      })    
    }
})

const uploadskillsreducer=uploadskillsslice.reducer
export default uploadskillsreducer

