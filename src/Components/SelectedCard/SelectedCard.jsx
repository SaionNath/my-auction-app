import React from 'react';
import removeImg from "../../assets/images/bin.png"

const SelectedCard = ({player, removePlayer}) => {
    // console.log(selectedplayer);

    const handleRemove = () => {
        removePlayer(player)
    }
    
    return (
    
            <div className='border-2 border-gray-300 flex justify-between items-center p-3 rounded-2xl'>
                <div className='flex items-center gap-5'>
                    <div>
                        <img src = {player.player_image} className='w-20 h-20 rounded-2xl' alt="" />
                    </div>

                    <div>
                        <h3 className='font-bold'>{player.player_name}</h3>
                        <p className='font-extralightlight'>{player.playing_role}</p>
                    </div>

                </div>
            
                    <div onClick={handleRemove}>
                        <img src = {removeImg} alt="" />
                    </div>
                </div>
    
    );
};

export default SelectedCard;