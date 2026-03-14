import React from "react";
import SelectedCard from "../SelectedCard/SelectedCard";

const SeletedPlayers = ({ seletePlayer, removePlayer}) => {
  console.log(seletePlayer);

  return (
    <div className="max-w-[1350px] mx-auto mt-10 space-y-3">
      {seletePlayer.map((player) => (
        <SelectedCard key={player.id} player={player} removePlayer = {removePlayer}></SelectedCard>
      ))}
    </div>
  );
};

export default SeletedPlayers;
