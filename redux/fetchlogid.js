
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const fetchLogid = createAsyncThunk("logid/fetchLogid", async () => {
  const logid = await AsyncStorage.getItem("logid");
  return logid;
});

export const fetchuserid=createAsyncThunk(
    "logid/fetchuserid",
    async()=>{
        const userid=await AsyncStorage.getItem('userid');
        return userid
    }
)

const logidSlice = createSlice({
  name: "logid",
  initialState: {
    logid: null,
    userid:null
  },
  reducers: {
    setLogid: (state, action) => {
      state.logid = action.payload;
      AsyncStorage.setItem("logid", action.payload);
    },
    setUserid:(state,action)=>{
        state.userid=action.payload
        AsyncStorage.setItem("userid",action.payload)
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchLogid.fulfilled, (state, action) => {
      state.logid = action.payload;
    })
    .addCase(fetchuserid.fulfilled,(state,action)=>{
        state.userid=action.payload
    })
  },
});

export const { setLogid,setUserid}= logidSlice.actions;
export default logidSlice.reducer;
