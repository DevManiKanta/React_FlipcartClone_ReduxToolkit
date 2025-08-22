import React,{useState,useEffect} from 'react';
import { CartStyle } from './MyReduxCartStyles';
import { Box, Typography,Button,Badge} from '@mui/material';
import { useSelector,useDispatch } from 'react-redux';
import { RootState } from '../Redux/Store';
import { AppDispatch } from '../Redux/Store';
import { fetchData } from '../Redux/ApiSlice';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import ShoppingCartTwoToneIcon from '@mui/icons-material/ShoppingCartTwoTone';
import { addToCart,removeFromCart,AddtoIndividualCart,DeletetoIndividualCart,cancelMyProduct,RemoveAllItems } from '../Redux/ApiSlice';
import { useCallback } from "react";
import useRazorpay from "react-razorpay";
import CancelIcon from '@mui/icons-material/Cancel';
import { useNavigate } from 'react-router-dom';
import { Notifications } from "react-push-notification";
import addNotification from "react-push-notification";



interface Istate {
    mylatestProductsData: {
      brand: string;
      category: string;
      description: string;
      discountPercentage: number;
      id: number;
      images: string[];
      price: number;
      rating: number;
      stock: number;
      thumbnail: string;
      title: string;
      Quantity:number;
    }[]
}  
const Reduxcart2 = () => {
    const [Quantity,setQuantity]=useState(1)
   const [text,setText]=useState(false)
    const useAppDispatch =()=>useDispatch<AppDispatch>()
    const disptch = useAppDispatch();
    const IncreaseQuantity=(ItemId:number)=>{
      disptch(AddtoIndividualCart(ItemId))
      buttonClick();
      setText(true)
    }
    const DecQuantity=(ItemId:number)=>{
      disptch(DeletetoIndividualCart(ItemId));
      RemovebuttonClick();
    }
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
             navigate("/")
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

    const cancelProduct=(ItemId:number)=>{
       
      disptch(cancelMyProduct(ItemId))

    }



    const buttonClick = () => {
      addNotification({
        title: 'new Item Successfully from Cart',
        message: " Item Added Successfully to Cart",
        theme: "light",
        closeButton: "X",
        backgroundTop: "rgb(236,103,2)",
        backgroundBottom: "rgb(139,231,139)",
        colorTop: "white",
        colorBottom: "rgb(25,118,210)",
        
        
      });
      
  };
  const RemovebuttonClick = () => {
    addNotification({
        title: "Item Removed Successfully",
        message: " Removed Item Successfully",
        theme: "light",
        closeButton: "X",
        backgroundTop: "rgb(139,231,139)",
        backgroundBottom: "rgb(236,103,2)",
        colorTop: "white",
        colorBottom: "rgb(25,118,210)",
        
         
    });
    
  };
    
  return (
    <Box>
      <Notifications position="top-right"/>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            ></IconButton>
            <Typography variant="h3" component="div" sx={{ flexGrow: 1 }} onClick={()=>navigate("/")}>
              Products
            </Typography>
            <Button color="inherit">
              <ShoppingCartTwoToneIcon sx={CartStyle.Icon} />
              <Badge
                color="secondary"
                badgeContent={LatestdataCrtLength}
              ></Badge>
            </Button>
          </Toolbar>
        </AppBar>
      </Box>
       {LatestdataCrtLength===0?<Box sx={CartStyle.EmptyCart}>
        <Typography variant='h5' >Your basket is empty! try to add something </Typography>
        <Box component={"img"} src="https://img.freepik.com/premium-photo/animated-businessman-curiously-peeks-into-empty-cart_351987-2103.jpg?ga=GA1.1.806405446.1701862305&semt=ais_ai_generated" sx={{width:"50%",height:"40vh",borderRadius:"15px"}}/>
        </Box>:null}
      <Box sx={{display:"flex",justifyContent:"center",flexDirection:"row",alignItems:"center",flexWrap:"wrap"}}>
            {
            IndividualItem.map((item:any,i)=>{
                    return (
                      <Box key={item.id} sx={CartStyle.CartItemMainBox}>
                        <Box sx={CartStyle.Cancelicon}><CancelIcon onClick={()=>cancelProduct(item.id)}/></Box>
                        <Box
                          component={"img"}
                          src={item.images[0]}
                          sx={{ width: "200px", height: "200px" }}
                        />
                        <Box sx={CartStyle.cartContent}>
                        <Typography>{item.title}</Typography>
                        <Typography>category: {item.category}</Typography>
                        <Typography>description: {item.description}</Typography>
                        <Typography>price: {item.price*item.Quantity}</Typography>
                        <Typography>Rating: {item.rating}</Typography>
                        <Typography>Quantity:{item.Quantity}</Typography>
                        <Box component={"img"} src="https://t3.ftcdn.net/jpg/05/22/90/42/240_F_522904247_sSkOUZF0wiy36coRAWMBqYWNB5JA2Os1.jpg" sx={{width:"100px",height:"100px"}}/>
                           <Box sx={CartStyle.IncBtnBox}>
                          <Button  variant="contained" color="info" onClick={()=>IncreaseQuantity(item.id)} disabled={Quantity>=10} >+</Button>
                          <Button  variant="contained" color="info" onClick={()=>DecQuantity(item.id)}>-</Button>
                          </Box>
                        </Box>
                      </Box>
                    );
                })
            }
      </Box>
      <Box sx={{position:"absolute",right:"10px",top:"6rem"}}>
        {LatestdataCrtLength===0?null:<Button variant='contained' color="warning" onClick={()=>navigate("/AddressDel")}>Place Order</Button>}
      </Box>
    </Box>
  );
}

export default Reduxcart2