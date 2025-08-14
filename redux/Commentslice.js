import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const fetchcomment=createAsyncThunk(
    "comment/fetchcomment",
    async(postid)=>{
        const response=await axios.post(`${IP}/fetchcomment`,{postid})
        return response.data
    }
    
)

export const uploadcomment=createAsyncThunk(
    "comment/uploadcomment",
    async({logid,comment,postid})=>{
        const response=await axios.post(`${IP}/postcomment`,{logid,comment,postid})
        return response.data
    }
    
)



const commentslice=createSlice({
    name:'comment',
    initialState:{
     commentloading:false,
     commentsuccess:false,
     uploadloading:false,
     uploadsuccess:false,
     commentdata:[]
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(fetchcomment.pending,(state)=>{
        state.commentloading=true
        state.commentsuccess=false
      })
      .addCase(fetchcomment.fulfilled,(state,action)=>{
        state.commentloading=false
        state.commentsuccess=action.payload.status==="ok"
        state.commentdata=action.payload.data

      })
      .addCase(uploadcomment.pending,(state,action)=>{
        state.uploadloading=true
        state.uploadsuccess=false
      

      })
      .addCase(uploadcomment.fulfilled,(state,action)=>{
        state.uploadloading=false
        state.uploadsuccess=action.payload.status==="ok"
      

      })
    }
})

const commentreducer=commentslice.reducer
export default commentreducer

