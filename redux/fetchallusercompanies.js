import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { IP } from "../Ip";

export const fetchallusers=createAsyncThunk(
    "fetchallusers/fetchallusers",
    async(query)=>{
        const response=await axios.post(`${IP}/fetchallusercompanies`,{query})
        return response.data
    }
)



const fetchallusersslice=createSlice({
    name:'fetchallusers',
    initialState:{
     userloading:false,
     usersuccess:false,
     userdata:[]
    },
    reducers:{
        resetdata:(state)=>{
            state.userloading=false,
            state.usersuccess=true,
            state.userdata=[]
        }
    },
    extraReducers:(builder)=>{
      builder
      .addCase(fetchallusers.pending,(state)=>{
        state.userloading=true
        state.usersuccess=false
      })
      .addCase(fetchallusers.fulfilled,(state,action)=>{
        state.userloading=false
        state.usersuccess=action.payload.status==="ok"
        state.userdata=action.payload.data

      })
    }
})

const fetchallusersreducer=fetchallusersslice.reducer
export default fetchallusersreducer

