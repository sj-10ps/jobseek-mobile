import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const uploadmessages=createAsyncThunk(
    "messages/uploadmessages",
    async({senderId,receiverId,text})=>{
        const response=await axios.post(`${IP}/messagespost`,{senderId,receiverId,text})
        return response.data
    }
)

export const fetchmessages=createAsyncThunk(
    "messages/fetchmessages",
    async({senderId,receiverId})=>{
        const response=await axios.get(`${IP}/messages/${senderId}/${receiverId}`)
        return response.data
    }
)



const messagesslice=createSlice({
    name:'messages',
    initialState:{
     sendloading:false,
     sendsuccess:false,

     fetchsuccess:false,
     fetchloading:false,
     messagedata:[]
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(uploadmessages.pending,(state)=>{
        state.sendloading=true
        state.sendsuccess=false
      })
      .addCase(uploadmessages.fulfilled,(state,action)=>{
        state.sendloading=false
        state.sendsuccess=true
     

      })

      .addCase(fetchmessages.pending,(state)=>{
        state.fetchloading=true
        state.fetchsuccess=false
      })
      .addCase(fetchmessages.fulfilled,(state,action)=>{
        state.fetchloading=false
        state.fetchsuccess=true
        state.messagedata=action.payload.data

      })
    }
})

const messagesreducer=messagesslice.reducer
export default messagesreducer

