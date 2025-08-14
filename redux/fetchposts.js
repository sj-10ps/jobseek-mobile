import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const fetchallposts=createAsyncThunk(
    "fetchpost/fetchallposts",
    async(userid)=>{
        const response=await axios.post(`${IP}/fetchpost`,{userid})
        return response.data
    }
)



const fetchpostsslice=createSlice({
    name:'fetchpost',
    initialState:{
     postloading:false,
     postsuccess:false,
     postdata:[]
    },
    reducers:{},
    extraReducers:(builder)=>{
      builder
      .addCase(fetchallposts.pending,(state)=>{
        state.postloading=true
        state.postsuccess=false
      })
      .addCase(fetchallposts.fulfilled,(state,action)=>{
        state.postloading=false
        state.postsuccess=action.payload.status==="ok"
        state.postdata=action.payload.data

      })
    }
})

const fetchpostsreducer=fetchpostsslice.reducer
export default fetchpostsreducer

