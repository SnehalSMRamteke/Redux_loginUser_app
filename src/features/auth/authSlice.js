import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getUserinfoAPI, loginUserAPI, registerUserAPI,  } from "./authAPI";


//REGISTER
export const registerUser = createAsyncThunk(
    "auth/register",
    async (formData , thunkAPI) =>{
        try {
            const res= await registerUserAPI(formData);
            return res.data; 
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data)
        }
    }
)


//LOGIN
export const loginUser = createAsyncThunk(
    "auth/login",
    async (data , thunkAPI) =>{
        try {
            const res= await loginUserAPI(data);
            return res.data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data)
        }
    }
)

//LOGIN
export const getUserInfo = createAsyncThunk(
    "auth/getUserInfo",
    async (_ , thunkAPI) =>{
        try {
            const res = await getUserinfoAPI();
            return res.data;
        } catch (error) {
            // If error.response exists, use it; otherwise, use a fallback message
            const message = error.response?.data || { msg: "Server is unreachable" };
            return thunkAPI.rejectWithValue(message);
        }
    }
)


//----SLICE-----


const initialState = {

    token : localStorage.getItem("token") || null,
    isAuthenticated : !!localStorage.getItem("token"),
    user : null,
    loading : false,
    error : null,

}

const authSlice = createSlice({
    name : "auth",
    initialState , 
    reducers : {
        logout : (state) => {
            state.token = null;
            state.user = null;
            state.isAuthenticated = false;
            localStorage.removeItem("token");
        },
    },

    extraReducers : (builder) =>{
        builder
    

    //register 
    .addCase(registerUser.pending , (state) => {

        state.loading = true;
    })

    .addCase(registerUser.fulfilled , (state) => {

        state.loading = false;
    })

    .addCase(registerUser.rejected , (state , action) => {

        state.loading = false;
        state.error = action.payload?.msg;
    })


    //login
    .addCase(loginUser.pending , (state) => {

        state.loading = true;
        state.error = null;
    })

    .addCase(loginUser.fulfilled , (state,action) => {

        state.loading = false;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        localStorage.setItem("token" , action.payload.token);

    })

    .addCase(loginUser.rejected , (state , action) => {

        state.loading = false;
        state.error = action.payload?.msg;
    })

    
    //getUserInfo
    .addCase(getUserInfo.fulfilled , (state,action) => {

        //state.user = action.payload.user;
        state.user = action.payload.user || action.payload; 
    })


    }
})


export const {logout} = authSlice.actions;
export default authSlice.reducer