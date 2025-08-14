import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const uploadexperience=createAsyncThunk(
    "uploadexperience/uploadexperience",
    async(formdata)=>{
        const response=await axios.post(`${IP}/uploadexperiencedetails`,formdata,{headers:{'Content-Type':'multipart/form-data'}})
        return response.data
    }
)



const uploadexperienceslice=createSlice({
    name:'uploadexperience',
    initialState:{
     loading:false,
     success:false
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(uploadexperience.pending,(state)=>{
        state.loading=true
        state.success=false
      })
      .addCase(uploadexperience.fulfilled,(state)=>{
        state.loading=false
        state.success=true
        
      })    
    }
})

const uploadexperiencereducer=uploadexperienceslice.reducer
export default uploadexperience

