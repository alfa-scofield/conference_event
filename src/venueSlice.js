// venueSlice.js
import { createSlice } from "@reduxjs/toolkit";

export const venueSlice = createSlice({
  name: "venue",
  initialState: [
    {
      img: "https://media.istockphoto.com/id/2227509513/photo/empty-screen-and-water-in-office-for-business-finance-conference-or-workshop-space-interior.jpg?s=612x612&w=0&k=20&c=gDgLHkRqFf72vxfcdJmu64wkvZBYeqtrD5dOkk6DemQ=",
      name: "Conference Room (Capacity:15)",
      cost: 400,
      quantity: 0,
    },
    {
      img: "https://media.istockphoto.com/id/120759015/photo/interior-of-a-conference-hall.jpg?s=612x612&w=0&k=20&c=XI9EgF16qBl8oBdgVvcYUBr0nPD9OkFLCLrIAlQ-92A=",
      name: "Auditorium Hall (Capacity:200)",
      cost: 1600,
      quantity: 0,
    },
    {
      img: "https://media.istockphoto.com/id/1484744344/photo/empty-classrooms-brightly-lit.jpg?s=612x612&w=0&k=20&c=tQdUUpGiGJ1-6jzzIsy58iI7-un_ECcVr3L6C1Kb-Yk=",
      name: "Presentation Room (Capacity:50)",
      cost: 800, 
      quantity: 0,
    },
    {
      img: "https://media.istockphoto.com/id/2227526888/photo/empty-office-screen-and-chairs-in-business-for-meeting-conference-or-workshop-space-interior.jpg?s=612x612&w=0&k=20&c=dtQDfaUmu7f8PWtnbEEwilppUuldD6sPiEkbdoZnYSA=",
      name: "Large Meeting Room (Capacity:10)",
      cost: 200,
      quantity: 0,
    },
    {
      img: "https://media.istockphoto.com/id/1414903732/photo/conference-room-with-round-table-and-four-chairs.jpg?s=612x612&w=0&k=20&c=5CfVD7ORNw6Rlp2oX9e7IP8gEMkUdOkQ_2VNx2fb3OQ=",
      name: "Small Meeting Room (Capacity:4)",
      cost: 110,
      quantity: 0,
    },
  
  ],
  reducers: {
   
    incrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index]) {
        if (state[index].name === " Auditorium Hall (Capacity:200)" && state[index].quantity >= 3) {
          return;        }
        state[index].quantity++;
      }
    },
    decrementQuantity: (state, action) => {
      const { payload: index } = action;
      if (state[index] && state[index].quantity > 0) {
        state[index].quantity--;
      }
    },
  },
});

export const { incrementQuantity, decrementQuantity } = venueSlice.actions;
export default venueSlice.reducer;
