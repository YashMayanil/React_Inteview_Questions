import React from 'react'

const CryptoCard = ({data}) => {
  return (
     <div className="card-container">
      {data.map((coin) => (
        <div className="card" key={coin.id}>
          <img src={coin.image} alt={coin.name} className="coin-image" />
          <h3>{coin.name}</h3>
          <p className="symbol">{coin.symbol.toUpperCase()}</p>
          <p className="price">${coin.current_price}</p>
          <p className="id">ID: {coin.id}</p>
        </div>
      ))}
    </div>
  )
}

export default CryptoCard
