import { createSlice } from '@reduxjs/toolkit'

export const authSlice = createSlice({
  name: 'auth',
  initialState: {
      isLoggedIn: false,
    user: null,
      taskId:"",
  },
  reducers: {
    setLogin: (state,actions) => {
      
          state.isLoggedIn = true
          state.user = actions.payload
    },
    setLogout: (state) => {
        state.isLoggedIn = false;
        state.user = null
    },
    setTaskId: (state,actions) => {
       state.taskId = actions.payload
    },
    
  }
})

// Action creators are generated for each case reducer function
export const { setLogin, setLogout,setTaskId } = authSlice.actions

export default authSlice.reducer