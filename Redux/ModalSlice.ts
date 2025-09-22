import { createSlice } from '@reduxjs/toolkit'

const initialState = {
LoginModal : false,
SignUpModal : false
}

const ModalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    OpenLoginModal : (state)=>{
    state.LoginModal = true
    },
    CloseLoginModal : (state)=>{
state.LoginModal = false
    },
    OpenSignUpModal : (state)=>{
state.SignUpModal = true
    },
    CloseSignUpModal : (state)=>{
state.SignUpModal = false
    }

    
  }
});

export const {OpenLoginModal,CloseLoginModal,OpenSignUpModal,CloseSignUpModal} = ModalSlice.actions

export default ModalSlice.reducer