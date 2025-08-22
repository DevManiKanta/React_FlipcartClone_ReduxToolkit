import React, { useEffect,useState } from 'react';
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
import { addToCart,removeFromCart } from '../Redux/ApiSlice';
import { useNavigate, useParams } from 'react-router-dom';
import { Notifications } from "react-push-notification";
import addNotification from "react-push-notification";
import GppBadSharpIcon from '@mui/icons-material/GppBadSharp';
import HighlightOffTwoToneIcon from '@mui/icons-material/HighlightOffTwoTone';


export const useAppDispatch =()=>useDispatch<AppDispatch>()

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
    Quantity: number;
  }[];
}

const Reduxcart = () => {
  const [message,setMessage] =useState(false)
  const disptch = useAppDispatch();
  const value = useSelector((state: RootState) => state.MyApiData.data);
  const { products }: any = value;
  const myProductsData = products;
  useEffect(() => {
    const DispatchedData = disptch(fetchData());
    console.log(DispatchedData);
  }, []);

  const Adding = (product: Istate["mylatestProductsData"]) => {
    disptch(addToCart({...product,Quantity:1}));
    buttonClick(product);
   
    
  };
  const Remove = (product:Istate["mylatestProductsData"] ) => {
    disptch(removeFromCart(product));
    RemovebuttonClick(product);
  };
  const LatestdataCrtLength = useSelector(
    (state: RootState) => state.MyApiData.Latestdata.length
  );
  const navigate = useNavigate();
  const MoveToCart = () => {
    navigate("/Reduxcart2");
  };
  const buttonClick = (product:any) => {
    addNotification({
      title: `${product.brand}Added Successfully to Cart`,
      message: `${product.description}`,
      theme: 'darkblue',
      closeButton:<GppBadSharpIcon sx={{color:" rgb(25,118,210)",fontSize:"30px"}}/> ,
      backgroundTop: "rgb(246,244,198)",
      backgroundBottom: "rgb(139,231,139)",
      colorTop: "rgb(25,118,210)",
      colorBottom: "rgb(25,118,210)",
      
    });
};
const RemovebuttonClick = (product:any) => {
  addNotification({
      title: `${product.brand} Removed`,
      message: " Removed Item Successfully",
      theme: 'darkblue',
      closeButton:<HighlightOffTwoToneIcon sx={{color:"rgb(25,118,210)",fontSize:"30px"}}/> ,
      backgroundTop: "rgb(233,201,171)",
      backgroundBottom: "rgb(233,201,171)",
      colorTop:"red",
      colorBottom:'red'
       
  });
  
};


 

  return (
    <Box>
      <Notifications position="top-left"/>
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
            <Typography variant="h3" component="div" sx={{ flexGrow: 1 }}>
              ReduxCart
            </Typography>
            {LatestdataCrtLength>0?
            <Button color="inherit" onClick={MoveToCart}>
              <ShoppingCartTwoToneIcon sx={CartStyle.Icon} />
              <Badge
                color="secondary"
                badgeContent={LatestdataCrtLength}
              ></Badge>
            </Button>:" "
}
          </Toolbar>
        </AppBar>
      </Box>
      <Box sx={CartStyle.MianBox}>
        {myProductsData &&
          myProductsData.map((item: any) => {
            return (
              <Box key={item.id} sx={CartStyle.CartBox}>
                <Box>
                  <Box
                    component={"img"}
                    src={item.images[0]}
                    sx={{
                      width: "300px",
                      height: "300px",
                      borderRadius: "10px",
                    }}
                  />
                </Box>
                <Box sx={{ margin: "20px", width: "50%" }}>
                  <Typography>Title: {item.brand}</Typography>
                  <Typography>category: {item.category}</Typography>
                  <Typography>description: {item.description}</Typography>
                  <Typography>price: {item.price}</Typography>
                  <Typography>Rating: {item.rating}</Typography>
                  <Typography>Stock:{item.stock}</Typography>
                  <Typography>Thumbnail:{item.thumbnail}</Typography>
                  <Box sx={CartStyle.BtnBox}>
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => Adding(item)}
                      sx={CartStyle.AddItenBtn}
                    >
                      Add To Cart
                    </Button>
                    <Button
                      variant="contained"
                      color="warning"
                      onClick={() => Remove(item)}
                    >
                      Remove Cart
                    </Button>
                  </Box>
                </Box>
                {/* <Button onClick={buttonClick}>123</Button> */}
              </Box>
            );
          })}
      </Box>
      {
          message && <Box sx={CartStyle.paymentMsg}>
                  <Typography  sx={CartStyle.PaymentFont} >Item Added Successfully</Typography>
              </Box>
        }
        
    </Box>
  );
};

export default Reduxcart;
