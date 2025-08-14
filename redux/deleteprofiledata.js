import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const deleteprofiledata=createAsyncThunk(
    "deleteprofiledata/deleteselectedrecord",
    async({type,id})=>{
       const response=await axios.post(`${IP}/deleteselectedrecord`,{type,id})
       return response.data
    }
)

const deleteselectedrecordslice=createSlice({
    name:"deleteselectedrecord",
    initialState:{
        deleteloading:false,
        deletesuccess:false,
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(deleteprofiledata.fulfilled,(state,action)=>{
        state.deleteloading=false,
        state.deletesuccess=action.payload.status==="ok"
     })
     .addCase(deleteprofiledata.pending,(state,action)=>{
        state.deleteloading=true,
        state.deletesuccess=false
     })
    }
})

const deleteselectedrecordreducer=deleteselectedrecordslice.reducer
export default deleteselectedrecordreducer