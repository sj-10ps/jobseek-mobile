import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const updateprofile=createAsyncThunk(
    "updateprofile/profileUpdate",
    async(formdata)=>{
       const response=await axios.post(`${IP}/profileUpdate`,formdata,{headers:{'Content-Type':'multipart/form-data'}})
       return response.data
    }
)

const updateprofileslice=createSlice({
    name:"updateprofile",
    initialState:{
        updatesuccess:false,
        updateloading:false,
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(updateprofile.fulfilled,(state,action)=>{
        state.updateloading=false,
        state.updatesuccess=action.payload.status==="ok"
     })
     .addCase(updateprofile.pending,(state,action)=>{
        state.updateloading=true,
        state.updatesuccess=false
     })
    }
})

const updateprofilereducer=updateprofileslice.reducer
export default updateprofilereducer