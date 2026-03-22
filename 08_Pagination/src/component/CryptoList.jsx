import React from 'react';
import "./CryptoCard.css";
import CryptoCard from './CryptoCard';

const CryptoList = ({ data }) => {
  return (
    <CryptoCard data = {data}/>
  );
};

export default CryptoList;