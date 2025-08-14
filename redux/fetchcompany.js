import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const fetchcompany=createAsyncThunk(
    "fetchcompany/fetchcompany",
    async(comid)=>{
       const response=await axios.post(`${IP}/fetchcompanydetails`,{companyid:comid})
       return response.data
    }
)

const fetchcompanyslice=createSlice({
    name:"fetchcompany",
    initialState:{
        companyloading:false,
        companysuccess:false,
        companydata:{}
    },
    reducers:{},
    extraReducers:(builder)=>{
     builder
     .addCase(fetchcompany.fulfilled,(state,action)=>{
        state.companyloading=false,
        state.companysuccess=true,
        state.companydata=action.payload.data

     })
     .addCase(fetchcompany.pending,(state,action)=>{
        state.companyloading=true,
        state.companysuccess=false
     })
    }
})

const fetchcompanyreducer=fetchcompanyslice.reducer
export default fetchcompanyreducer