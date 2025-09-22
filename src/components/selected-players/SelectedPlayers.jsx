import React from 'react';
import SelectedCard from '../SelectedCard/SelectedCard';


const SelectedPlayers = ({purchasedPlayers,removeCard}) => {
    return (
        <div className=' max-w-[1200px] mx-auto '>
            {
                purchasedPlayers.map(
                    player=><SelectedCard key={player.id} player={player} purchasedPlayers={purchasedPlayers}
                    removeCard={removeCard}/>
                )
            }
        </div>
    );
};

export default SelectedPlayers;