import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  personalInfo: {},
  address: {},
  education: {},
  experience: {},
  hobby: {},
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    savePersonalInfo: (state, action) => {
      state.personalInfo = action.payload;
    },
    saveAddress: (state, action) => {
      state.address = action.payload;
    },
    saveEducation: (state, action) => {
      state.education = action.payload;
    },
    saveExperience: (state, action) => {
      state.experience = action.payload;
    },
    saveHobby: (state, action) => {
      state.hobby = action.payload;
    },
  },
});

export const {
  savePersonalInfo,
  saveAddress,
  saveEducation,
  saveExperience,
  saveHobby,
} = formSlice.actions;

export default formSlice.reducer;