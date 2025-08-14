
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { IP } from '../Ip';


export const loginUser = createAsyncThunk(
  'login/loginUser',
  async (formdata) => {

      const response = await axios.post(`${IP}/login`, formdata,{headers:{'Content-Type':'multipart/form-data'}});
      return response.data
   
  }
);



const loginSlice = createSlice({
  name: 'login',
  initialState: {
    loading: false,
    success: false,
    loginid: null,
    userid:null,
    usertype:null
  },
   reducers:{},
  
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.success = false;
      
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.status==="ok";
        state.loginid = action.payload.log_id;
        state.userid = action.payload.userId;
        state.usertype=action.payload.usertype;

      })
      
  },
});

const loginreducer=loginSlice.reducer
export default loginreducer
