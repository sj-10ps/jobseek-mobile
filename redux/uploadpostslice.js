import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const uploadpost=createAsyncThunk(
    "uploadpost/uploadpost",
    async(formdata)=>{
        const response=await axios.post(`${IP}/uploadpost`,formdata,{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)



const uploadpostSlice=createSlice({
    name:'uploadpost',
    initialState:{
     loading:false,
     success:false
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(uploadpost.pending,(state)=>{
        state.loading=true
        state.success=false
      })
      .addCase(uploadpost.fulfilled,(state,action)=>{
        state.loading=false
        state.success=action.payload.status==="ok"
        
      })
    }
})

const uploadpostreducer=uploadpostSlice.reducer
export default uploadpostreducer

