import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';




interface MyData {
    loading: boolean
    data:{
        brand: string
        category: string
        description:string
        discountPercentage: number
        id: number
        images:  string[]
        price: number
        rating: number
        stock: number
        thumbnail:string
        Qunatity:number
        title: string
    }[]
    Latestdata:{    brand: string
category: string
description:string
discountPercentage: number
id: number
images:  string[]
price: number
rating: number
stock: number
thumbnail:string
Quantity:number
title: string}[]
    
}
interface Product{
    brand: "",
    category: "",
    description: "",
    discountPercentage: 0,
    id: 0,
    images: [],
    price: 0,
    rating: 0,
    stock: 0,
    thumbnail: "",
    Quantity:1
    title: ""

}

const initialState: MyData = {
    loading: false,
    data: [],
    Latestdata:[]
}



  export const fetchData = createAsyncThunk('FetchMyData', async ():Promise<[]> => {
   try {
    const response = await fetch("https://dummyjson.com/products");
    return await response.json();
    
   } catch (error) {
      throw error;
    
   }

})

  export const PostSlice = createSlice({
    name: "fetchingData",
    initialState,
    reducers: {
      addToCart: (state, action) => {
        const Z = state.Latestdata.filter(
          (item) => item.id === action.payload.id
        );
        if (Z.length === 0) {
          state.Latestdata.push(action.payload);
        }
      },
      removeFromCart: (state, action) => {
        state.Latestdata.splice(action.payload, 1);
      },
      AddtoIndividualCart: (state, action) => {
        console.log(action.payload);
        console.log(state.Latestdata);
        const myIncdata= state.Latestdata.map((item) => {
          if (item.id === action.payload) {
            item.Quantity += Number(1);
          }
          return item;
        });
         state.Latestdata=myIncdata
      },
      DeletetoIndividualCart:(state, action)=>{
        console.log(action.payload);
        console.log(state.Latestdata);
        const myIncdata= state.Latestdata.map((item) => {
          if (item.id === action.payload) {
             if(item.Quantity>1)
            item.Quantity -= Number(1);
          }
          return item;
        });

         state.Latestdata=myIncdata

      },
      cancelMyProduct:(state, action)=>{
        const Removedsinglecard = state.Latestdata.filter((item)=>{
            return item.id !== action.payload
        })
        console.log(Removedsinglecard,"Removed single")
         state.Latestdata=Removedsinglecard

      },
      RemoveAllItems:(state,action)=>{
           console.log(action.payload,"RemoveAllItems")
           state.Latestdata.splice(action.payload)

      }
    },
    extraReducers: (builder) => {
      builder.addCase(fetchData.pending, (state) => {
        state.loading = true;
      });
      builder.addCase(fetchData.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      });
      builder.addCase(fetchData.rejected, (state) => {
        state.loading = false;
      });
    },
  });
  
  export const postReducer = PostSlice.reducer;
  export const {addToCart, removeFromCart,AddtoIndividualCart,DeletetoIndividualCart,cancelMyProduct,RemoveAllItems}=PostSlice.actions
