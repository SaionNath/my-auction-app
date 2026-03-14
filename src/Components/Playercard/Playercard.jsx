import React, { useState } from "react";
import userImg from "../../assets/images/Group.png";
import flagImg from "../../assets/images/Vector.png";
import { toast } from "react-toastify";

const Playercard = ({
  player,
  balance,
  setBalace,
  seletePlayer,
  setSelectePlayer,
}) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleClick = (playerData) => {
    
    if (balance < player["price"]) {
      toast("Not enough coin");
      return;
    }

    if (seletePlayer.length === 6) {
      toast("6 players are already selected");
      return;
    }

    setIsSelected(true);
    setBalace(balance - player["price"]);
    setSelectePlayer([...seletePlayer, playerData]);
  };

  return (
    <div className="card bg-base-100 shadow-sm p-3">
      <figure>
        <img
          className="w-full h-[300px]"
          src={player["player_image"]}
          alt={player["player_name"]}
        />
      </figure>
      <div className="mt-4">
        <div className="flex gap-2">
          <img src={userImg} alt="" />
          <h2 className="card-title">{player["player_name"]}</h2>
        </div>

        <div className="flex justify-between items-center mt-4 border-b-2 pb-2">
          <div className="flex gap-2">
            <img src={flagImg} alt="" />
            <span>{player["player_country"]}</span>
          </div>

          <button className="btn">{player["playing_role"]}</button>
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="font-semibold">Rating</span>
          <span>{player["rating"]}</span>
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="font-semibold">{player["batting_style"]}</span>
          <span>{player["bowling_style"]}</span>
        </div>

        <div className="card-actions flex justify-between items-center mt-4">
          <span className="font-semibold">Price: ${player["price"]}</span>
          <button
            onClick={() => {
              handleClick(player);
            }}
            disabled={isSelected}
            className="btn"
          >
            {isSelected ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Playercard;
