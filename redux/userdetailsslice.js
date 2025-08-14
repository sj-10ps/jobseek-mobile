import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

import { IP } from "../Ip";


export const fetchuserdetails=createAsyncThunk(
    "userdetails/fetchuserdetails",
    async(userid)=>{
        const response=await axios.post(`${IP}/fetchdetails`,{userid})
        return response.data
    }
)

const fetchdetailsSlice=createSlice({
    name:"userdetails",
    initialState:{
    loading:false,
    success:false,
    profiledata:[],
    certificatedata:[],
    educationdata:[],
    experiencedata:[],
    skillsdata:[]
    },
    reducers:{},
    extraReducers:(builder)=>{
       builder.addCase(fetchuserdetails.fulfilled,(state,action)=>{
        state.loading=false
        state.success=action.payload.status==="ok"
        state.profiledata=action.payload.profiledata
        state.certificatedata=action.payload.certificatedata
        state.educationdata=action.payload.educationdata
        state.experiencedata=action.payload.experiencedata
        state.skillsdata=action.payload.skillsdata
       })
       .addCase(fetchuserdetails.pending,(state,action)=>{
        state.loading=true
        state.success=false
        
       })
    }
})

const fetchdetailsreducer=fetchdetailsSlice.reducer
export default fetchdetailsreducer
