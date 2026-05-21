import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { MenuModule } from "@/types/menu.types";

interface NavState {
  modules: MenuModule[];
}

const initialState: NavState = { modules: [] };

const navSlice = createSlice({
  name: "nav",
  initialState,
  reducers: {
    setModules(state, action: PayloadAction<MenuModule[]>) {
      state.modules = action.payload;
    },
    clearNav(state) {
      state.modules = [];
    },
  },
});

export const { setModules, clearNav } = navSlice.actions;
export default navSlice.reducer;
