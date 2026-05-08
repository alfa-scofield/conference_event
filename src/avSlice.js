	import { createSlice } from "@reduxjs/toolkit";

export const avSlice = createSlice({
  name: "av",
  initialState: [
    {
		img: "https://media.istockphoto.com/id/912129780/photo/presentation-with-lcd-video-projector-in-office.jpg?s=612x612&w=0&k=20&c=WMvs5lUa4xZhrb5HvqNoqhC7OR-3GyXveYUoAHUFH4c=",
		name: "Projectors",
		cost: 150,
		quantity: 0,
	},
    {
		img: "https://media.istockphoto.com/id/905675742/photo/hi-fi-acoustic-sound-system-closeup.jpg?s=612x612&w=0&k=20&c=JafP0TTTgx2DG_NcG24D_ad_OWsiYcfw3E7th_1cIhU=",
		name: "Speaker",
		cost: 120,
		quantity: 0,
    },
    {
		img: "https://media.istockphoto.com/id/2242657219/photo/microphone-on-stage-with-blurred-lights-in-background.jpg?s=612x612&w=0&k=20&c=xclkSkWD5kXIpehsgTxyEzW_Kjoaf695PsIXYSmP2uo=",
		name: "Microphones",
		cost: 45,
		quantity: 0,
    },
    {
		img: "https://media.istockphoto.com/id/2206329350/photo/whiteboard.jpg?s=612x612&w=0&k=20&c=z8-4BDuWuarUToRiSodCNXrJWi4ZEFwZq8koDqxFtqU=",
		name: "Whiteboards",
		cost: 60,
		quantity: 0,
    },

    {
		img: "https://media.istockphoto.com/id/529428882/photo/blank-paper-sheet-on-wooden-stick.jpg?s=612x612&w=0&k=20&c=-tFih06runJcUqHhNtaySWa7JwVZixhbJ6ApbkDqPDU=",
		name: "Signage",
		cost: 10,
		quantity: 0,
    },


  ],

  reducers: {
    incrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item) {
            item.quantity++;
        }
    },
    decrementAvQuantity: (state, action) => {
        const item = state[action.payload];
        if (item && item.quantity > 0) {
            item.quantity--;
        }
    },
  },
});

export const { incrementAvQuantity, decrementAvQuantity } = avSlice.actions;

export default avSlice.reducer;
