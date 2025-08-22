import React from 'react';
import { Box } from '@mui/material';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Reduxcart from './Myreduxcart/Reduxcart';
import Reduxcart2 from './Myreduxcart/Reduxcart2';
import AddressDel from './AddressDel';

function App() {
  return (
    <Box>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Reduxcart />} />
          <Route path="/Reduxcart2" element={<Reduxcart2 />} />
          <Route path="/AddressDel" element={<AddressDel/>}/>
        </Routes>
      </BrowserRouter>
    </Box>
  );
}

export default App;