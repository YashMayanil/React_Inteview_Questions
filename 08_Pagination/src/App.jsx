import React, { useState,useEffect } from 'react'
import axios from "axios"
import CryptoList from "./component/CryptoList.jsx"
import Pagination from '@mui/material/Pagination';
import "./App.css"

const App = () => {

const [data,setData]= useState([]);
const [currentPage,setCurrentPage]=useState(1);
const itemPerPage=10;

//pagination logic 
const startIndex = (currentPage-1)*itemPerPage;
const endIndex = startIndex + itemPerPage;

const currentData = data.slice(startIndex,endIndex) 

 async function getData(){
  const data = await axios.get("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false");
  setData(data.data)
 }

 useEffect(()=>{
  getData();
 },[])
  
  return (
    <div>
      <CryptoList data={currentData}/>
        <div style={{ display: "flex", justifyContent: "center", margin: "30px 0" }}>
        <Pagination
          count={Math.ceil(data.length / itemPerPage)}
          page={currentPage}
          onChange={(e, value) => setCurrentPage(value)}
          color="primary"
        />
      </div>
    </div>

    
  )
}

export default App
