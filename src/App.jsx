import { Suspense, useState } from "react";
import "./App.css";
import { ToastContainer} from 'react-toastify';

import AvailablePlayers from "./Components/AvailablePlayers/AvailablePlayers";
import Navbar from "./Components/Navbar/Navbar";
import SeletedPlayers from "./Components/SeletedPlayers/SeletedPlayers";

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
};

const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [balance, setBalace] = useState(60000000);
  const [seletePlayer, setSelectePlayer] = useState([]);

  const removePlayer = (p) => {
    const newData = seletePlayer.filter(ply => ply.id !== p.id)
    setSelectePlayer(newData)
    setBalace(balance + p.price)
    
  }

  return (
    <>
      <Navbar balance={balance}></Navbar>

      <div className="max-w-[1350px] mx-auto flex justify-between items-center">
        <h2 className="text-2xl font-semibold">
          {
            toggle ? "Available players" : `Selected Players (${seletePlayer.length}/6)`
          }
        </h2>

        <div>
          <button
            onClick={() => setToggle(true)}
            className={`py-3 px-5 border-r-0 border-1 border-gray-400 rounded-l-2xl ${
              toggle === true ? "bg-[#E7FE29]" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`py-3 px-5 border-l-0 border-1 border-gray-400 rounded-r-2xl ${
              toggle === false ? "bg-[#E7FE29]" : ""
            }`}
          >
            Selected ({seletePlayer.length})
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl items-center justify-center"></span>
          }
        >
          <AvailablePlayers
            key={playersPromise.id}
            playersPromise={playersPromise}
            balance={balance}
            setBalace={setBalace}
            seletePlayer={seletePlayer}
            setSelectePlayer={setSelectePlayer}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SeletedPlayers
          removePlayer = {removePlayer}
          seletePlayer={seletePlayer}
        ></SeletedPlayers>
      )}

      <ToastContainer/>
    </>
  );
}

export default App;
