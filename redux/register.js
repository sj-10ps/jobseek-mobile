
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { IP } from '../Ip';


export const registeruser = createAsyncThunk(
  'register/registeruser',
  async (formdata) => {

      const response = await axios.post(`${IP}/userregister`, formdata,{headers:{'Content-Type':'multipart/form-data'}});
      return response.data
   
  }
);



const registerslice = createSlice({
  name: 'register',
  initialState: {
    loading: false,
    success: false
  },
   reducers:{},
  
  extraReducers: (builder) => {
    builder
      .addCase(registeruser.pending, (state) => {
        state.loading = true;
        state.success = false;
      
      })
      .addCase(registeruser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.status==="ok";
      })
      
  },
});

const registerreducer=registerslice.reducer
export default registerreducer
