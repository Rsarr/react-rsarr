import React from 'react'
import PlayerCard from './PlayerCard'
import players from "../players"

const PlayerList = () => {

  console.log(players); // Log the players array to verify its structure
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {players.map((player, index) => (
        <PlayerCard key={index} {...player}/>
      ))}
    </div>
  )
}

export default PlayerList
