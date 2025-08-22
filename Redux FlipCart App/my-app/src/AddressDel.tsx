import React, { useState } from 'react';
import { Box, Typography,Button } from '@mui/material';
import { CartStyle } from './Myreduxcart/MyReduxCartStyles';
import { useCallback } from "react";
import useRazorpay from "react-razorpay";
import { useNavigate } from 'react-router-dom';
import { useSelector,useDispatch } from 'react-redux';
import { RootState } from './Redux/Store';
import { AppDispatch } from './Redux/Store';
import { RemoveAllItems } from './Redux/ApiSlice';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';



const AddressDel = () => {
  const [message,setMessage] =useState(false)
  const useAppDispatch =()=>useDispatch<AppDispatch>()
    const disptch = useAppDispatch();
    const LatestdataCrtLength= useSelector((state:RootState)=>state.MyApiData.Latestdata.length) 
    const IndividualItem= useSelector((state:RootState)=>state.MyApiData.Latestdata)
  

     const myTotalPrice= IndividualItem && IndividualItem.reduce(
        (accumulator, currentValue) => accumulator+currentValue.price*currentValue.Quantity,
        0
      );
    console.log(myTotalPrice)

    const navigate=useNavigate()
    const [Razorpay] = useRazorpay();
    const handleMyPayment = useCallback(async () => {
      const options = {
        key: "rzp_test_Sb2X13ja9SNuMt", 
        amount: `${myTotalPrice*100}`,
        currency: "INR",
        name: "Acme Corp",
        description: "Test Transaction",
        image: "https://example.com/your_logo",
        order_id: "",
        handler: function (response:any) {
         console.log("did",response.razorpay_payment_id);
         if(response.razorpay_payment_id){
             disptch(RemoveAllItems(IndividualItem))
             setMessage(true)
              setTimeout(() => {
                navigate("/")
              },3000);
         }
        },
        prefill: {
          name: "raj",
          email: "youremail@example.com",
          contact: "9955522229",
        },
        notes: {
          address: "Razorpay Corporate Office",
        },
        theme: {
          color: "#3399cc",
        },
      };
    
      const rzp1 = new Razorpay(options);
    
      rzp1.on("payment.failed", function (response:any) {
        console.log(response)
        console.log(response.error.code);
      
      });
    
      rzp1.open();
    },
    [Razorpay])
  return (
    <Box sx={{position:"relative"}}>
        <Box sx={CartStyle.Addcard}>
          <Box sx={CartStyle.AddBox}>
            <Box sx={{textAlign:"left"}}>
          <Typography sx={{color:"white",fontSize:"40px"}}>Delivery Address</Typography>
          <Typography sx={CartStyle.AddFont}>Name:Manikanta</Typography>
          <Typography sx={CartStyle.AddFont}>Ph:98667558*</Typography>
          <Typography sx={CartStyle.AddFont}>Hno:320, vinayanknagar ,hyd-500067</Typography>
          </Box>
          <Box component={"img"} src ="https://img.freepik.com/premium-photo/delivery-man-riding-scooter-illustration_99297-37.jpg?ga=GA1.1.806405446.1701862305&semt=ais_ai_generated" sx={{width:"100px",height:"100px",borderRadius:"15px"}}/>
          </Box>
          <Box sx={CartStyle.OrderBox}>
              <Typography sx={CartStyle.AddFontNewAdd}>+ Add a new Address</Typography>
          </Box>
          <Box sx={CartStyle.OrderBox}>
              <Typography sx={CartStyle.AddFontNewAdd} >Order Summary</Typography>
          </Box>
          <Box sx={CartStyle.OrderBox}>
              <Typography sx={CartStyle.AddFontNewAdd} >payment Options</Typography>
          </Box>
           <Button variant="contained" color="warning" onClick={handleMyPayment} >Proceed to Pay</Button>
        </Box>
        {
          message && <Box sx={CartStyle.paymentMsg}>
                  <Typography  sx={CartStyle.PaymentFont} >Payment Processed Successfully</Typography>
                  <Box><CheckCircleIcon/></Box>
              </Box>
        }
    </Box>
  )
}

export default AddressDel