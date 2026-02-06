import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  header: {
    vr_no: "",
    vr_date: "",
    ac_name: "",
    ac_amt: 0,
    status: "A"
  },
  details: []
};

const salesSlice = createSlice({
  name: "sales",
  initialState,
  reducers: {
    setHeader(state, action) {
      state.header = { ...state.header, ...action.payload };
    },

    addRow(state) {
      state.details.push({
        sr_no: state.details.length + 1,
        item_code: "",
        item_name: "",
        description: "",
        qty: 1,
        rate: 0
      });
    },

    updateRow(state, action) {
      const { index, field, value } = action.payload;
      state.details[index][field] = value;
    },

    removeRow(state, action) {
      state.details.splice(action.payload, 1);
      state.details.forEach((row, i) => (row.sr_no = i + 1));
    },

    calculateTotal(state) {
      state.header.ac_amt = state.details.reduce(
        (sum, row) => sum + row.qty * row.rate,
        0
      );
    },

    resetForm() {
      return initialState;
    }
  }
});

export const {
  setHeader,
  addRow,
  updateRow,
  removeRow,
  calculateTotal,
  resetForm
} = salesSlice.actions;

export default salesSlice.reducer;
