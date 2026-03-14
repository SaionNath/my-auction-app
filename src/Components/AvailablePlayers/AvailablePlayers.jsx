import React, { use } from "react";
import Playercard from "../Playercard/Playercard";

const AvailablePlayers = ({
  playersPromise,
  setBalace,
  balance,
  seletePlayer,
  setSelectePlayer,
}) => {
  const playerData = use(playersPromise);
//   console.log(playerData);

  return (
    <div className="max-w-[1350px] mx-auto my-5 grid grid-cols-1 md:grid-cols-3 gap-4">
      {playerData.map((player) => (
        <Playercard
          key={player.id}
          player={player}
          balance={balance}
          setBalace={setBalace}
          seletePlayer={seletePlayer}
          setSelectePlayer={setSelectePlayer}
        ></Playercard>
      ))}
    </div>
  );
};

export default AvailablePlayers;
